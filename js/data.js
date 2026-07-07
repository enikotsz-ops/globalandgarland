// Mock content for the Cultural Events Explorer.
// image.url is filled in later from real photo research; the app always
// falls back to a themed gradient card if the url is missing or fails to load.

export const EVENTS = [
  {
    id: "venice-masquerade",
    name: "Carnevale di Venezia (Venetian Masquerade)",
    shortName: "Venetian Masquerade Ball",
    city: "Venice",
    country: "Italy",
    continent: "Europe",
    category: "Masquerade & Ball",
    categoryIcon: "🎭",
    gradient: "from-purple-700 via-fuchsia-700 to-indigo-800",
    dateLabel: "Late Jan – Mar 2, 2027 (dates shift with Lent)",
    months: [1, 2, 3],
    durationDays: 17,
    crowdLevel: "High",
    costLevel: "$$$$",
    bestFor: ["Romance", "Photography", "History", "Costume design"],
    description:
      "For over two weeks before Lent, Venice's squares and canals fill with elaborately masked figures in 18th-century-style gowns, tricorn hats, and hand-painted bauta and moretta masks. Grand masquerade balls are held inside historic palazzi, alongside free public events like the Flight of the Angel over Piazza San Marco and the Best Mask contest.",
    significance:
      "The tradition dates to the 12th century, when masks let Venetians of every class mingle anonymously, blurring rank for the length of the festival. Napoleon banned it in 1797; it was revived only in 1979 as a deliberate act of cultural preservation, and mask-making is now a protected Venetian craft (many masks are still made by hand in centuries-old ateliers).",
    highlights: [
      "Ballo del Doge - the flagship masked ball inside a historic palazzo",
      "Volo dell'Angelo - an aerialist 'flies' down into Piazza San Marco to open Carnevale",
      "Free public masquerading and photography throughout the city, not just paid balls",
    ],
    tips: [
      "Ball tickets (€200–€900) sell out months ahead; book by November for a Feb/Mar event.",
      "Rent or commission a mask from a Venetian atelier rather than a costume shop for real craftsmanship.",
      "Hotel prices spike hardest on the two weekends nearest Fat Tuesday - the mid-week days are calmer and cheaper.",
    ],
    nearestAirport: "VCE",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Venice_Carnival_-_Masked_Lovers_(2010).jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Marta H.", rating: 5, year: 2025, comment: "The Ballo del Doge was genuinely magical - like stepping into a painting. Worth saving up for once in your life." },
      { author: "Ben O.", rating: 4, year: 2024, comment: "Free events in the piazzas are just as atmospheric as the paid balls if your budget is tighter. Just go at dusk for the best light." },
      { author: "Priya S.", rating: 5, year: 2024, comment: "Rented a mask from a small shop off a side canal - the artisan told me its history for ten minutes. Made the whole trip." },
      { author: "Louis F.", rating: 3, year: 2023, comment: "Gorgeous but very touristy near San Marco. Wander to Cannaregio for quieter, equally beautiful mask displays." },
    ],
  },

  {
    id: "rio-carnival",
    name: "Rio Carnival",
    shortName: "Rio Carnival",
    city: "Rio de Janeiro",
    country: "Brazil",
    continent: "South America",
    category: "Carnival",
    categoryIcon: "🎉",
    gradient: "from-amber-500 via-rose-600 to-fuchsia-700",
    dateLabel: "Feb 12 – Feb 17, 2027 (Sambadrome parades Feb 13–14)",
    months: [2],
    durationDays: 6,
    crowdLevel: "Extreme",
    costLevel: "$$$",
    bestFor: ["Music & dance", "Nightlife", "Spectacle", "Group travel"],
    description:
      "The world's largest carnival: samba schools of thousands compete in a all-night parade through the purpose-built Sambadrome, while street parties (blocos) take over nearly every neighborhood with live drumming, costume, and dancing that runs for days.",
    significance:
      "Rooted in Portuguese Lenten traditions merged with West African rhythm and Brazilian street culture, the modern samba-school parade format emerged in the 1930s. Competing schools rehearse their theme, music, and costumes for a full year - it's simultaneously a massive folk celebration and a fiercely judged artistic competition broadcast nationally.",
    highlights: [
      "Sambadrome parades - top-tier samba schools compete through the night",
      "Street blocos - free, neighborhood-level parties open to everyone",
      "Carnival balls in historic venues like the Copacabana Palace",
    ],
    tips: [
      "Sambadrome grandstand tickets range widely - arquibancada (bleacher) seats are far cheaper than frisa (box) seats.",
      "Book accommodation 6+ months out; prices in Copacabana/Ipanema triple during Carnival week.",
      "Keep valuables minimal at street blocos - they're joyous but extremely crowded.",
    ],
    nearestAirport: "GIG",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Carnaval_celebrations_at_Sambadrome,_Rio_2019_03.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Diego R.", rating: 5, year: 2025, comment: "Nothing prepares you for the scale of the Sambadrome at 2am with 60,000 people screaming the same samba lyric. Bucket list, no question." },
      { author: "Hannah W.", rating: 5, year: 2024, comment: "Skipped the Sambadrome and just did street blocos every day - cheaper, and honestly felt more like the 'real' carnival." },
      { author: "Tomás L.", rating: 4, year: 2024, comment: "Book flights absurdly early. We waited until December and prices had already doubled." },
      { author: "Aiko N.", rating: 4, year: 2023, comment: "Go with a local guide or tour at least for the first blocos - helped us navigate crowds and stay safe with belongings." },
    ],
  },

  {
    id: "day-of-dead-oaxaca",
    name: "Día de los Muertos en Oaxaca",
    shortName: "Day of the Dead - Oaxaca",
    city: "Oaxaca City",
    country: "Mexico",
    continent: "North America",
    category: "Ancestral Remembrance",
    categoryIcon: "💀",
    gradient: "from-orange-600 via-pink-600 to-purple-800",
    dateLabel: "Oct 31 – Nov 2, 2026",
    months: [10, 11],
    durationDays: 3,
    crowdLevel: "High",
    costLevel: "$$",
    bestFor: ["Cultural immersion", "Photography", "Food", "Family travel"],
    description:
      "Oaxaca is widely considered the most powerful place to experience Día de los Muertos: family altars (ofrendas) piled with marigolds, candles, and pan de muerto; candlelit all-night vigils in cemeteries like Xoxocotlán; and comparsas - costumed street processions with brass bands weaving through town.",
    significance:
      "The holiday fuses pre-Hispanic Mesoamerican beliefs about death as a continuation of life with Catholic All Souls' observances brought by Spanish colonization. Families believe the veil between worlds thins on these nights, and they welcome deceased relatives home with the food, drink, and music those relatives loved in life - it's remembrance framed as joyful reunion, not mourning.",
    highlights: [
      "Panteón (cemetery) vigils in Xoxocotlán and San Felipe - marigold paths and candlelight, not to be photographed intrusively",
      "Comparsas - costumed brass-band processions through the historic center",
      "Home and public ofrendas throughout the city, especially around the Zócalo",
    ],
    tips: [
      "Visit cemetery vigils respectfully with a local guide - these are real family observances, not a show for tourists.",
      "Book Oaxaca City hotels by mid-year; the historic center sells out completely for this week.",
      "Learn a few phrases and ask before photographing altars or families - permission is customary and appreciated.",
    ],
    nearestAirport: "OAX",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Catrina_3.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Renata G.", rating: 5, year: 2025, comment: "The cemetery at Xoxocotlán at midnight, candles as far as you can see - one of the most moving things I've witnessed traveling." },
      { author: "Sam K.", rating: 5, year: 2024, comment: "Went with a small local-guide tour to the panteones and it completely changed the experience - respectful, informative, unforgettable." },
      { author: "Isabel M.", rating: 4, year: 2024, comment: "Incredibly beautiful but do your research on etiquette beforehand. This is a family holiday first, tourist event second." },
      { author: "Chris D.", rating: 4, year: 2023, comment: "Book early - we tried in September for a November trip and the good hotels downtown were already gone." },
    ],
  },

  {
    id: "la-tomatina",
    name: "La Tomatina",
    shortName: "La Tomatina",
    city: "Buñol (near Valencia)",
    country: "Spain",
    continent: "Europe",
    category: "Food Festival",
    categoryIcon: "🍅",
    gradient: "from-red-600 via-orange-500 to-red-800",
    dateLabel: "Last Wednesday of August - Aug 26, 2026",
    months: [8],
    durationDays: 1,
    crowdLevel: "Extreme",
    costLevel: "$",
    bestFor: ["Adventure", "Group travel", "Unique bragging rights"],
    description:
      "For exactly one hour, around 20,000 ticketed participants pack Buñol's narrow streets and pelt each other with over 100 tons of overripe tomatoes trucked in for the occasion, until the entire town runs red. Fire trucks hose everything down afterward, and the town spends the rest of the day celebrating.",
    significance:
      "Accounts of the origin vary - a food fight among friends in 1945, a prank on a bad musician, a protest that turned into produce-throwing - but by the 1950s it had become an annual town tradition. Franco's government briefly banned it in the 1950s for having no religious basis, which only cemented its status as an act of local identity and joyful anarchy; it's now capped and ticketed to protect the small town from overcrowding.",
    highlights: [
      "The hour-long tomato battle itself, kicked off by someone climbing a greased pole to grab a ham",
      "Palm Sunday–style truck parade delivering the tomatoes into the town square",
      "Post-fight street celebrations once the fire hoses clear the square",
    ],
    tips: [
      "You must buy an official ticket in advance - it's capped at ~20,000 and sells out; there's no walk-up entry.",
      "Wear old shoes and clothes you're happy to throw away; goggles are a smart, common addition.",
      "Base yourself in Valencia (30 min by train) rather than tiny Buñol, which has very limited lodging.",
    ],
    nearestAirport: "VLC",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Arrojando_tomates_desde_un_cami%C3%B3n_-_La_Tomatina_2010.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Jonas P.", rating: 5, year: 2025, comment: "Utterly ridiculous and completely joyful. An hour of chaos I'll be telling stories about for decades." },
      { author: "Marie C.", rating: 4, year: 2024, comment: "Buy tickets the moment they open - official sales sell out fast and you don't want a scalper." },
      { author: "Ravi T.", rating: 4, year: 2024, comment: "Goggles were the best decision I made all trip. Acidic tomato juice in your eyes is no joke." },
      { author: "Elena V.", rating: 5, year: 2023, comment: "Stay in Valencia and take the morning train - Buñol itself has almost nowhere to sleep during the festival." },
    ],
  },

  {
    id: "holi",
    name: "Holi",
    shortName: "Holi",
    city: "Mathura & Vrindavan (near Delhi)",
    country: "India",
    continent: "Asia",
    category: "Color Festival",
    categoryIcon: "🎨",
    gradient: "from-pink-500 via-yellow-400 to-sky-500",
    dateLabel: "Early March 2027 (exact date follows the lunar calendar)",
    months: [3],
    durationDays: 2,
    crowdLevel: "High",
    costLevel: "$",
    bestFor: ["Color & photography", "Community", "Music", "Budget travel"],
    description:
      "The 'festival of colors' erupts across India as people throw handfuls of vividly colored powder (gulal) and water at friends, family, and strangers alike, accompanied by drumming, dancing, and sweets like gujiya. Mathura and Vrindavan, associated with Krishna's childhood, hold the country's most famous and extended Holi celebrations, including the flower-throwing Phoolon Wali Holi and the Lath Mar Holi where women mock-beat men with sticks.",
    significance:
      "Holi celebrates the arrival of spring and the triumph of good over evil, commemorated through the story of Prahlad and the demoness Holika (burned in effigy the night before as Holika Dahan). Its deeper social function is a temporary suspension of hierarchy: for one day, caste, class, age, and gender lines blur as everyone is equally covered in color.",
    highlights: [
      "Lath Mar Holi in Barsana, days before main Holi",
      "Holika Dahan bonfires the night before color-throwing begins",
      "Community color-throwing in temple courtyards and open streets",
    ],
    tips: [
      "Wear old white clothes (the classic look) and oil your hair/skin beforehand - colors wash out easier.",
      "Buy organic/herbal gulal where possible; some cheap powders use harsh dyes.",
      "Expect bhang (a cannabis-infused drink) to be openly offered in some areas - it's optional and traditional, not mandatory.",
    ],
    nearestAirport: "DEL",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Holi_-_Festival_of_Colors_2014.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Meera J.", rating: 5, year: 2025, comment: "Lath Mar Holi in Barsana a few days before the main event was chaotic, funny, and completely unlike anything else I've seen." },
      { author: "Oscar L.", rating: 5, year: 2024, comment: "Strangers kept pulling me into their color-throwing circles - the sense of shared joy is hard to describe until you're in it." },
      { author: "Nadia F.", rating: 4, year: 2024, comment: "Wear clothes you don't mind ruining and bring a waterproof phone pouch. Colors get everywhere, including your ears." },
      { author: "Karim B.", rating: 4, year: 2023, comment: "Mathura/Vrindavan felt more authentic than the touristy Holi parties in bigger cities - worth the extra travel." },
    ],
  },

  {
    id: "diwali",
    name: "Diwali (Deepavali)",
    shortName: "Diwali",
    city: "Varanasi & nationwide",
    country: "India",
    continent: "Asia",
    category: "Festival of Lights",
    categoryIcon: "🪔",
    gradient: "from-amber-400 via-orange-500 to-red-600",
    dateLabel: "Nov 8, 2026 (main night; celebrations span 5 days)",
    months: [11],
    durationDays: 5,
    crowdLevel: "High",
    costLevel: "$$",
    bestFor: ["Spirituality", "Photography", "Food", "Family travel"],
    description:
      "Millions of oil lamps (diyas) and candles light up homes, temples, and riverbanks across India, paired with fireworks, sweets, and family gatherings. Varanasi's Dev Deepawali (the Diwali-adjacent 'Great Ganges Lights' festival) sees the entire riverfront ghats blanketed in lamps reflected on the water - one of the most photographed sights in India.",
    significance:
      "Diwali marks the victory of light over darkness and good over evil, tied to several regional stories including Lord Rama's return from exile. It's a five-day festival with distinct rituals each day - including Dhanteras (wealth), Naraka Chaturdashi, the main lamp-lighting night, and Bhai Dooj (siblings) - making it as much about renewal and family bonds as about the visual spectacle.",
    highlights: [
      "Ganges ghats in Varanasi blanketed with thousands of floating and standing diyas",
      "Home rangoli (colored floor art) and lamp displays across every neighborhood",
      "Fireworks and sweets exchanges among family and neighbors",
    ],
    tips: [
      "Book a boat on the Ganges for Dev Deepawali night in Varanasi weeks ahead - they sell out.",
      "Air quality can dip sharply from fireworks in major cities; those sensitive to smoke should plan accordingly.",
      "Try local sweets shops (mithai) in the days leading up - many make limited festival-only varieties.",
    ],
    nearestAirport: "DEL",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Diwali_Diyas_Lamps.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Ananya R.", rating: 5, year: 2025, comment: "Watching the Varanasi ghats fill with lamps at dusk from a small boat is something I'll remember for the rest of my life." },
      { author: "Tom H.", rating: 4, year: 2024, comment: "Fireworks are intense in the big cities - if you have breathing sensitivities, a smaller town or riverside town is more comfortable." },
      { author: "Divya P.", rating: 5, year: 2024, comment: "Staying with a local family for Diwali (through a homestay) gave us access to rituals we'd never have seen as random tourists." },
      { author: "Felix N.", rating: 4, year: 2023, comment: "Reserve your Ganges boat trip at least two weeks out - the good operators fill up fast for Dev Deepawali." },
    ],
  },

  {
    id: "oktoberfest",
    name: "Oktoberfest",
    shortName: "Oktoberfest",
    city: "Munich",
    country: "Germany",
    continent: "Europe",
    category: "Beer & Folk Festival",
    categoryIcon: "🍺",
    gradient: "from-blue-700 via-sky-500 to-amber-400",
    dateLabel: "Sept 19 – Oct 4, 2026",
    months: [9, 10],
    durationDays: 16,
    crowdLevel: "Extreme",
    costLevel: "$$$",
    bestFor: ["Beer & food", "Group travel", "Tradition", "Music"],
    description:
      "The world's largest folk festival: 16 days of enormous beer tents (each run by a different Munich brewery), Bavarian brass bands, roller coasters and carnival rides, and millions of visitors in traditional lederhosen and dirndls at the Theresienwiese fairgrounds.",
    significance:
      "Oktoberfest began in 1810 as a public celebration of the royal wedding of Bavarian Crown Prince Ludwig, with horse races on the fields that gave the Theresienwiese its name. Its evolution into a beer-and-folk-culture institution over two centuries makes it as much a showcase of Bavarian identity - costume, brass music, food - as it is a drinking festival.",
    highlights: [
      "The Grand Entry of the Oktoberfest Landlords and Breweries opening parade",
      "Traditional costume and riflemen's parade through central Munich",
      "Individual beer tents, each with its own character, band, and specialty food",
    ],
    tips: [
      "Reserve a table in a major tent (Hofbräu, Augustiner, etc.) months ahead for weekends - walk-in seating is scarce after late morning.",
      "Weekday afternoons are dramatically less crowded than weekend evenings.",
      "Only Oktoberfest-brewed beer (a stronger seasonal Märzen-style) is served - pace yourself; steins are a full liter.",
    ],
    nearestAirport: "MUC",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Oktoberfest_bierzelt2.JPG", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Klaus B.", rating: 5, year: 2025, comment: "Went for a weekday lunch session instead of a weekend night - got a table with no reservation and the atmosphere was still fantastic." },
      { author: "Sophie A.", rating: 4, year: 2024, comment: "Reserve tents early if you want weekends. We didn't and spent an hour walking between tents looking for space." },
      { author: "Marco D.", rating: 5, year: 2024, comment: "The brass bands switching between drinking songs and surprisingly excellent covers is half the fun." },
      { author: "Grace L.", rating: 3, year: 2023, comment: "Fun but very packed and expensive by the second week. Go in the first few days if you can." },
    ],
  },

  {
    id: "songkran",
    name: "Songkran",
    shortName: "Songkran (Thai New Year)",
    city: "Chiang Mai",
    country: "Thailand",
    continent: "Asia",
    category: "Water Festival",
    categoryIcon: "💦",
    gradient: "from-cyan-500 via-blue-500 to-teal-600",
    dateLabel: "Apr 13 – 15, 2027",
    months: [4],
    durationDays: 3,
    crowdLevel: "Extreme",
    costLevel: "$$",
    bestFor: ["Adventure", "Group travel", "Heat relief", "Community"],
    description:
      "Thailand's traditional New Year turns entire cities into good-natured water fights: streets fill with pickup trucks, water guns, and hoses as everyone - locals and travelers alike - soaks everyone else. Chiang Mai's old city moat becomes the epicenter, alongside quieter, more devotional temple rituals of pouring scented water over Buddha images and elders' hands.",
    significance:
      "Songkran was traditionally a gentle purification rite: water poured over Buddha statues and the hands of elders and monks as a blessing, paired with house cleaning and merit-making to start the new year fresh. The modern citywide water fight grew from that same symbolism of washing away the old year's misfortune, scaled up into full-contact street celebration, especially since the mid-20th century.",
    highlights: [
      "Chiang Mai moat - the most famous, most intense water-fight zone",
      "Rod Nam Dam Hua - the quieter, respectful hand-water-pouring blessing for elders",
      "Temple visits for Buddha image bathing rituals on the first morning",
    ],
    tips: [
      "Waterproof or dry bags are essential - phones do not survive Songkran otherwise.",
      "Expect to be soaked from the moment you leave your hotel; dress accordingly and don't wear anything valuable.",
      "The holiday's meaning runs deeper than the water fight - visiting a temple ceremony on day one adds real context.",
    ],
    nearestAirport: "CNX",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Chiang-Mai_Thailand_Songkran-Festival-2017-07.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Nok S.", rating: 5, year: 2025, comment: "The moat in Chiang Mai is total joyful mayhem for three days straight - bring a waterproof phone case and expect to make new friends constantly." },
      { author: "Liam P.", rating: 5, year: 2024, comment: "Started our first morning at a temple ceremony before the water fights began - really grounded the whole experience." },
      { author: "Yuki T.", rating: 4, year: 2024, comment: "Everything gets soaked including your hotel room if it's near the action - pack a dry bag for electronics." },
      { author: "Dev A.", rating: 4, year: 2023, comment: "It's intense - by day two we needed a break from the crowds, but absolutely worth doing once." },
    ],
  },

  {
    id: "inti-raymi",
    name: "Inti Raymi",
    shortName: "Inti Raymi (Festival of the Sun)",
    city: "Cusco",
    country: "Peru",
    continent: "South America",
    category: "Ancestral Sun Festival",
    categoryIcon: "☀️",
    gradient: "from-orange-500 via-amber-600 to-red-700",
    dateLabel: "Jun 24, 2027",
    months: [6],
    durationDays: 1,
    crowdLevel: "High",
    costLevel: "$$",
    bestFor: ["History", "Ceremony & ritual", "Photography", "Andean culture"],
    description:
      "A large-scale theatrical reenactment of the Inca winter solstice ceremony honoring Inti, the sun god, staged in Quechua with hundreds of performers in Inca dress. It moves through three sites in Cusco across the day, climaxing at the Sacsayhuamán fortress above the city with a symbolic llama offering and blessing for the year ahead.",
    significance:
      "Inti Raymi was the most important ceremony in the Inca calendar, marking the winter solstice and the Inca New Year, when the Sapa Inca (emperor) sought Inti's blessing for the coming agricultural cycle. Spanish colonizers banned it in 1572; it was revived in 1944 as a historical reenactment based on colonial-era chronicles, and has since grown into one of South America's largest living-history events and a point of pride for Quechua cultural identity.",
    highlights: [
      "Sacsayhuamán fortress finale - the ceremony's largest and most photographed segment",
      "Procession from the Qorikancha temple through Cusco's main plaza",
      "Traditional Quechua dress, music, and Quechua-language ceremonial dialogue throughout",
    ],
    tips: [
      "Free public viewing areas exist, but ticketed grandstand seats at Sacsayhuamán offer a far clearer view of the finale.",
      "Cusco sits at ~3,400m altitude - arrive a few days early to acclimatize before a full day on your feet.",
      "Hotel rates in Cusco rise for the week around June 24 - book well ahead.",
    ],
    nearestAirport: "CUZ",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Peru_-_Cusco_122_-_Inti_Raymi_solstice_festival_(7625304144).jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Valentina C.", rating: 5, year: 2025, comment: "The scale of the Sacsayhuamán finale, with the whole fortress as a backdrop, is breathtaking. Bring sun protection - you're at altitude all day." },
      { author: "Noah G.", rating: 4, year: 2024, comment: "Arrived in Cusco only a day before and felt the altitude hard. Give yourself at least 2-3 days to adjust first." },
      { author: "Camila R.", rating: 5, year: 2024, comment: "Paid for grandstand seating at Sacsayhuamán and it was worth every dollar - free viewing areas get packed and distant." },
      { author: "Ethan W.", rating: 4, year: 2023, comment: "Combine it with a few days in the Sacred Valley beforehand - Inti Raymi hits differently once you understand the history." },
    ],
  },

  {
    id: "kumbh-mela",
    name: "Kumbh Mela",
    shortName: "Kumbh Mela",
    city: "Prayagraj (rotates among 4 cities)",
    country: "India",
    continent: "Asia",
    category: "Religious Gathering",
    categoryIcon: "🙏",
    gradient: "from-yellow-500 via-orange-600 to-rose-700",
    dateLabel: "Next major gathering (Nashik, Simhastha): ~Aug 2027 - exact dates set by astrological calendar",
    months: [1, 2, 8],
    durationDays: 45,
    crowdLevel: "Extreme",
    costLevel: "$",
    bestFor: ["Spirituality", "Human scale & scope", "Anthropology", "Once-in-a-lifetime"],
    description:
      "The largest peaceful gathering of humans on Earth: tens of millions of Hindu pilgrims, sadhus (holy men), and ascetics converge at a sacred river confluence for ritual bathing believed to cleanse sin and free the soul from the cycle of rebirth. The site rotates among four cities - Prayagraj, Haridwar, Nashik, and Ujjain - on a staggered cycle set by planetary positions.",
    significance:
      "Rooted in the Hindu myth of the Samudra Manthan (churning of the cosmic ocean), where drops of the nectar of immortality fell at these four sites. UNESCO inscribed it as Intangible Cultural Heritage in 2017, citing it as an extraordinary exercise in mass logistics, spiritual tolerance, and social cohesion - temporary cities of tents and infrastructure spring up to house tens of millions of visitors.",
    highlights: [
      "Shahi Snan (Royal Bath) days - the most sacred bathing dates, when Akharas of Naga sadhus process to the river",
      "The tent city itself - a temporary metropolis with its own infrastructure, hospitals, and kitchens",
      "Satsangs and discourses from renowned spiritual teachers held throughout the grounds",
    ],
    tips: [
      "This is first and foremost a pilgrimage, not a tourist spectacle - dress modestly and be respectful around bathing rituals.",
      "Crowd density on Shahi Snan days is intense; if that's overwhelming, visit on an adjacent, quieter day instead.",
      "Basic tent accommodation is available on-site and books out; many visitors instead stay in the host city and travel in.",
    ],
    nearestAirport: "IXD",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Third_Shahi_Snan_in_Hari_Ki_Pauri.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Arjun M.", rating: 5, year: 2025, comment: "There is no way to convey the scale until you're standing in it - millions of people and it still feels organized and calm." },
      { author: "Helena S.", rating: 4, year: 2025, comment: "Went on a non-bathing day specifically to avoid the biggest crowds and still felt the full atmosphere without the crush." },
      { author: "Vikram N.", rating: 5, year: 2019, comment: "Talking with sadhus who'd walked for weeks to get there gave me more perspective on devotion than anything else I've experienced." },
      { author: "Grace T.", rating: 4, year: 2019, comment: "Logistics are the real story here - the temporary infrastructure for tens of millions of people is astonishing in itself." },
    ],
  },

  {
    id: "chinese-new-year",
    name: "Chinese New Year (Spring Festival)",
    shortName: "Chinese New Year",
    city: "Beijing & nationwide",
    country: "China",
    continent: "Asia",
    category: "Lunar New Year",
    categoryIcon: "🧧",
    gradient: "from-red-600 via-rose-600 to-yellow-500",
    dateLabel: "Feb 2027 (exact date follows the lunar calendar)",
    months: [1, 2],
    durationDays: 15,
    crowdLevel: "Extreme",
    costLevel: "$$",
    bestFor: ["Family & tradition", "Food", "Fireworks", "Temple fairs"],
    description:
      "China's most important holiday: a 15-day celebration beginning with a family reunion dinner on New Year's Eve, followed by temple fairs, lion and dragon dances, fireworks, and red-envelope gift-giving, closing with the Lantern Festival where cities are hung with thousands of illuminated lanterns.",
    significance:
      "Rooted in ancient agrarian and lunar-calendar traditions and the legend of Nian, a beast repelled by loud noise, red color, and light - the origin of firecrackers and red decorations still used today. It is the world's largest annual human migration, as hundreds of millions travel home (chunyun) to reunite with family, making it as much about kinship and ancestor reverence as public spectacle.",
    highlights: [
      "Temple fairs (miao hui) - food stalls, folk performances, and games in historic temple grounds",
      "Lion and dragon dance processions through city streets and shopping districts",
      "Lantern Festival finale on the 15th night, with cities blanketed in illuminated lanterns",
    ],
    tips: [
      "Domestic trains and flights are extremely booked around the holiday due to chunyun (mass homeward travel) - book well ahead.",
      "Many small businesses close for the week; plan around major sights and hotel dining instead.",
      "Fireworks restrictions vary by city - Beijing's are more limited now, while smaller towns can be spectacular.",
    ],
    nearestAirport: "PEK",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Kung_Hei_Fat_Choi!_(6834861529).jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Wei L.", rating: 5, year: 2025, comment: "The temple fairs are the real highlight for a visitor - food, performances, and crafts you won't find any other time of year." },
      { author: "Sara M.", rating: 4, year: 2024, comment: "Book domestic transport far in advance - chunyun travel volume is no joke and everything sells out." },
      { author: "Haruto K.", rating: 5, year: 2024, comment: "The Lantern Festival closing night in a smaller city (we went to Nanjing) was more magical than the bigger, more restricted Beijing celebrations." },
      { author: "Julia R.", rating: 4, year: 2023, comment: "Plan for a lot of closed restaurants and shops early in the week - hotel restaurants saved us more than once." },
    ],
  },

  {
    id: "mardi-gras",
    name: "Mardi Gras",
    shortName: "Mardi Gras",
    city: "New Orleans",
    country: "USA",
    continent: "North America",
    category: "Carnival",
    categoryIcon: "🎭",
    gradient: "from-purple-600 via-emerald-500 to-yellow-400",
    dateLabel: "Season runs Jan – Feb 16, 2027 (Fat Tuesday)",
    months: [1, 2],
    durationDays: 14,
    crowdLevel: "Extreme",
    costLevel: "$$",
    bestFor: ["Music", "Parades", "Food", "Nightlife"],
    description:
      "Weeks of parades by 'krewes' (social clubs) roll through New Orleans with elaborate floats throwing beads, coins, and hand-decorated 'throws' to crowds, building to Fat Tuesday itself - the last blowout before Ash Wednesday and Lent - filled with brass bands, costumes, and the French Quarter at full volume.",
    significance:
      "Brought by French colonists, Mardi Gras ('Fat Tuesday') is the final feast before Lenten fasting begins. New Orleans' krewe parade tradition dates to the 1850s, and its Afro-Caribbean-influenced Black Masking Indian tribes - who spend a full year hand-beading elaborate suits - represent a distinct, historically significant strand of the celebration rooted in resistance and pride within New Orleans' Black community.",
    highlights: [
      "Krewe of Rex and Zulu parades on Mardi Gras Day itself",
      "Black Masking Indians appearing in hand-sewn, beaded suits on Mardi Gras morning",
      "French Quarter and Bourbon Street street parties running late into the night",
    ],
    tips: [
      "Family-friendly parade viewing is easiest uptown on St. Charles Avenue; Bourbon Street skews toward an adult, rowdier crowd.",
      "Bring a bag for catches (beads/throws) and comfortable shoes - you'll be standing and walking for hours.",
      "Book lodging as early as possible; the whole city fills up and rates multiply for the final parade weekend.",
    ],
    nearestAirport: "MSY",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Knights_of_Chaos_parade,_New_Orleans_Mardi_Gras_2024-02-08_-_261.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Brandon T.", rating: 5, year: 2025, comment: "Watching the Black Masking Indians on Mardi Gras morning was a completely different, more powerful experience than the big commercial parades." },
      { author: "Lucy A.", rating: 4, year: 2024, comment: "We went uptown on St. Charles for a mellower, more family-friendly parade experience versus the Bourbon Street scene." },
      { author: "Marcus J.", rating: 5, year: 2024, comment: "Bring a bag - you will end up with an absurd amount of beads and doubloons whether you try to or not." },
      { author: "Nina P.", rating: 4, year: 2023, comment: "Book hotels absurdly early - by January most of the city was already sold out for the final weekend." },
    ],
  },

  {
    id: "up-helly-aa",
    name: "Up Helly Aa",
    shortName: "Up Helly Aa (Fire Festival)",
    city: "Lerwick, Shetland",
    country: "Scotland, UK",
    continent: "Europe",
    category: "Fire Festival",
    categoryIcon: "🔥",
    gradient: "from-orange-700 via-red-800 to-neutral-900",
    dateLabel: "Last Tuesday of January - Jan 26, 2027",
    months: [1],
    durationDays: 1,
    crowdLevel: "Medium",
    costLevel: "$$",
    bestFor: ["History", "Photography", "Small-town atmosphere", "Viking heritage"],
    description:
      "Nearly 1,000 torch-bearing 'guizers' in Viking costume parade a full-size replica longship through Lerwick after dark, ending with the ship set ablaze in a dramatic torch-throwing ceremony. The night continues with the guizer squads touring local halls performing skits and dances until dawn.",
    significance:
      "A distinctly Shetland invention rather than an ancient survival - Up Helly Aa emerged in the 1880s, deliberately reviving and reinventing Norse imagery to assert Shetland's Scandinavian heritage (the islands were under Norse rule until 1469) against increasing 'Scottishisation.' It has since grown into the islands' defining act of communal identity, organized entirely by volunteer guizer squads.",
    highlights: [
      "The torchlit procession and longship burning - the visual centerpiece, best viewed from the harbor area",
      "Guizer squad hall visits - costumed troupes performing skits at halls across town through the night",
      "The Guizer Jarl's squad - the lead Viking-costumed procession leader and his retinue",
    ],
    tips: [
      "Lerwick is small and lodging is limited - book accommodation as early as possible, ideally a year out.",
      "It's midwinter Shetland: dress for genuine cold and wind on the harbor front.",
      "The procession is free and open to the public; hall events after are mostly by invitation/local ticket, so plan to enjoy the procession and town atmosphere.",
    ],
    nearestAirport: "LSI",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Lerwick_Up_Helly_Aa_2019_Galley_Burning.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Fiona M.", rating: 5, year: 2025, comment: "Watching a thousand torches move through a dark harbor town toward a full-size longship is unlike anything else in Europe." },
      { author: "Erik J.", rating: 4, year: 2024, comment: "Book a place to stay a year ahead - Lerwick genuinely runs out of rooms for this one small night." },
      { author: "Anna K.", rating: 5, year: 2024, comment: "The town's pride and hospitality made this feel intimate despite the huge spectacle of the burning ship." },
      { author: "Callum R.", rating: 4, year: 2023, comment: "Dress for brutal Shetland January wind - we underestimated it standing out on the harbor front for the burning." },
    ],
  },

  {
    id: "timkat",
    name: "Timkat (Ethiopian Epiphany)",
    shortName: "Timkat",
    city: "Gondar & Lalibela",
    country: "Ethiopia",
    continent: "Africa",
    category: "Religious Gathering",
    categoryIcon: "✝️",
    gradient: "from-emerald-600 via-yellow-500 to-red-600",
    dateLabel: "Jan 19, 2027 (Jan 20 in leap years)",
    months: [1],
    durationDays: 3,
    crowdLevel: "High",
    costLevel: "$",
    bestFor: ["Spirituality", "Photography", "History", "Ethiopian Orthodox culture"],
    description:
      "Ethiopian Orthodox Christians celebrate Christ's baptism with a colorful procession of tabots (replicas of the Ark of the Covenant) carried from churches to a body of water, where priests bless the crowd and pilgrims re-enact baptismal vows by immersing themselves. Gondar's Fasilides Bath complex, built for exactly this purpose in the 17th century, draws the largest and most photographed celebration.",
    significance:
      "Timkat (meaning 'baptism') is one of the most important festivals in Ethiopian Orthodox Christianity, one of the world's oldest Christian traditions. The night-long vigil, torch-lit procession of tabots, and dawn blessing of the water reenact Christ's baptism in the Jordan River, and the event was inscribed by UNESCO as Intangible Cultural Heritage in 2019.",
    highlights: [
      "Fasilides Bath ceremony in Gondar - priests bless the pool before pilgrims enter the water",
      "Overnight tabot processions from churches to the baptismal site, with chanting and traditional umbrellas",
      "Colorful, hand-woven traditional dress worn by the vast majority of attendees",
    ],
    tips: [
      "Gondar draws the biggest crowds; Lalibela and Addis Ababa host smaller, still-powerful versions if you prefer more space.",
      "Arrive well before dawn for the water-blessing ceremony - the best viewing spots near the bath fill early.",
      "Dress modestly and ask before photographing pilgrims in the water - this is an active religious rite, not a performance.",
    ],
    nearestAirport: "ADD",
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Celebrating_Timkat_in_Ethiopia.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Bethlehem A.", rating: 5, year: 2025, comment: "The tabot procession by torchlight through Gondar the night before is as moving as the water ceremony itself - don't just show up for the morning." },
      { author: "Owen C.", rating: 4, year: 2024, comment: "We got to the Fasilides Bath area a bit late and viewing was already tight - go a good few hours before dawn." },
      { author: "Sara G.", rating: 5, year: 2024, comment: "Lalibela's smaller-scale Timkat gave us a more personal view of the rituals compared to Gondar's bigger crowds." },
      { author: "Michael T.", rating: 4, year: 2023, comment: "Extraordinary living history - the traditional dress and chanting made it feel centuries old, because it is." },
    ],
  },

  {
    id: "fes-sacred-music",
    name: "Fes Festival of World Sacred Music",
    shortName: "Fes Sacred Music Festival",
    city: "Fes",
    country: "Morocco",
    continent: "Africa",
    category: "Music Festival",
    categoryIcon: "🎶",
    gradient: "from-emerald-600 via-teal-600 to-indigo-700",
    months: [6],
    dateLabel: "Early–mid June 2027 (exact dates announced by organizers closer to the date)",
    durationDays: 9,
    crowdLevel: "Medium",
    costLevel: "$$$",
    bestFor: ["Music", "Spirituality", "Interfaith culture", "History"],
    description:
      "For over a week, Fes's ancient medina and the grand Bab Al Makina square host sacred and spiritual music from around the world - Sufi devotional chant, Gregorian chant, Indian ragas, flamenco, and more - performed against the backdrop of the Royal Palace walls and the Jnan Sbil Gardens.",
    significance:
      "Founded in 1994 by scholar Faouzi Skali partly as a deliberate response to the first Gulf War, arguing that music could bridge divided faiths. It draws on Fes's centuries-old history as a meeting point of Muslim, Jewish, and Christian communities, and has hosted performers from Youssou N'Dour to Björk to Ravi Shankar alongside daytime public forums on spirituality and dialogue.",
    highlights: [
      "Evening concerts at Bab Al Makina, the former royal ceremonial square",
      "Free daytime 'Fes Forum' talks on spirituality and intercultural dialogue",
      "Intimate garden concerts at Jnan Sbil",
    ],
    tips: [
      "Headline evening concerts sell out - book through the official festival site a month or two ahead.",
      "Riads in the medina fill up fast during festival week; reserve early.",
      "Dress modestly and keep quiet during devotional pieces - many performances are genuine sacred rituals, not just concerts.",
    ],
    image: { url: null, credit: null },
    reviews: [
      { author: "Nadia B.", rating: 5, year: 2025, comment: "Hearing Sufi chant echo off the walls of Bab Al Makina at night was unlike any concert I've been to." },
      { author: "Peter L.", rating: 4, year: 2024, comment: "The free daytime forum talks added real depth - don't just show up for the evening shows." },
      { author: "Aisha R.", rating: 5, year: 2024, comment: "Book a riad in the medina early; walking distance to the venues made the week so much easier." },
      { author: "Tom H.", rating: 4, year: 2023, comment: "A wonderfully calm, reflective festival compared to most - bring an open mind to unfamiliar musical traditions." },
    ],
  },

  {
    id: "sham-el-nessim",
    name: "Sham el-Nessim",
    shortName: "Sham el-Nessim",
    city: "Nationwide",
    country: "Egypt",
    continent: "Africa",
    category: "Spring Festival",
    categoryIcon: "🌸",
    gradient: "from-lime-500 via-emerald-500 to-sky-500",
    months: [4, 5],
    dateLabel: "The Monday after Coptic Easter - expected around early May 2027 (date shifts yearly)",
    durationDays: 1,
    crowdLevel: "Medium",
    costLevel: "$",
    bestFor: ["Food", "Family & tradition", "Budget travel", "Local life"],
    description:
      "Egyptians of every faith spend the day picnicking in parks, gardens, and along the Nile corniche, dyeing and eating colored eggs, and sharing fesikh (fermented salted fish), green onions, and lupin beans in a nationwide outdoor holiday.",
    significance:
      "Dating to around 2700 BCE as the ancient harvest festival of Shemu, it predates both Christianity and Islam in Egypt and is uniquely celebrated across religious lines today. Eggs symbolize rebirth and onions were once sacred in mummification rites - a rare thread of pharaonic tradition still practiced by ordinary Egyptians every year.",
    highlights: [
      "Family picnics in parks and along the Nile corniche nationwide",
      "Dyeing and decorating eggs the evening before",
      "Traditional fesikh and renga (fermented and smoked fish) shared at every gathering",
    ],
    tips: [
      "Stick to reputable, established fesikh vendors - fermented fish made unsafely causes real cases of food poisoning every year; smoked renga is a safer alternative.",
      "It's a public holiday, so banks, offices, and many shops close for the day.",
      "Any major city park, zoo, or the Alexandria corniche gives you the full atmosphere - no tickets or reservations needed.",
    ],
    image: { url: null, credit: null },
    reviews: [
      { author: "Youssef K.", rating: 4, year: 2025, comment: "Joined a local family's picnic in Al-Azhar Park - such a relaxed, joyful day compared to the busier festivals." },
      { author: "Claire D.", rating: 3, year: 2024, comment: "Skipped the fesikh after hearing the food-safety warnings and just enjoyed the eggs and atmosphere - still worth it." },
      { author: "Omar S.", rating: 5, year: 2024, comment: "Alexandria's corniche on Sham el-Nessim is packed with families flying kites and grilling - a great slice of real Egyptian life." },
      { author: "Marina F.", rating: 4, year: 2023, comment: "Such a low-key, free holiday - no tickets, just show up to any park with a picnic blanket." },
    ],
  },

  {
    id: "nowruz-iran",
    name: "Nowruz (Persian New Year)",
    shortName: "Nowruz",
    city: "Nationwide",
    country: "Iran",
    continent: "Asia",
    category: "New Year",
    categoryIcon: "🔥",
    gradient: "from-amber-400 via-orange-500 to-emerald-600",
    months: [3],
    dateLabel: "Around the spring equinox - expected March 20, 2027",
    durationDays: 13,
    crowdLevel: "Low",
    costLevel: "$",
    bestFor: ["Spirituality", "Family & tradition", "History"],
    description:
      "Persian New Year opens with Chaharshanbe Suri, when people leap over bonfires the eve before the equinox to cast off misfortune, followed by 13 days centered on the Haft-sin table - seven symbolic items, painted eggs, and a goldfish - and closing with Sizdah Bedar, a mandatory outdoor picnic day.",
    significance:
      "Rooted in three-thousand-year-old Zoroastrian tradition, Nowruz marks the precise astronomical moment of the spring equinox and is celebrated across the Persianate world from Iran to Central Asia and the Caucasus. It is recognized by the United Nations as International Nowruz Day, and remains overwhelmingly a home-and-family holiday rather than a public spectacle.",
    highlights: [
      "Chaharshanbe Suri bonfire-jumping on the eve before the equinox",
      "The Haft-sin table displayed in homes throughout the 13 days",
      "Sizdah Bedar - a nationwide outdoor picnic day closing the celebration",
    ],
    tips: [
      "Nowruz is experienced mainly through home and family gatherings rather than public events - a homestay or local invitation goes a long way.",
      "Check current government travel advisories before planning a visit, as several countries maintain elevated caution levels for travel to Iran.",
      "Modest dress is required nationally in Iran, not just during Nowruz.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Haft-sin,_Nowruz,_Still-life-3205068.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Leila M.", rating: 5, year: 2024, comment: "Being invited to a family's Haft-sin table was the most memorable part of visiting during Nowruz." },
      { author: "David R.", rating: 4, year: 2023, comment: "Check travel advisories carefully and plan through a trusted local contact - this isn't a casual backpacker destination." },
      { author: "Farah N.", rating: 5, year: 2023, comment: "Chaharshanbe Suri bonfires in the neighborhood the night before were unexpectedly moving to watch." },
      { author: "Sam W.", rating: 4, year: 2022, comment: "A quiet, deeply meaningful holiday - don't expect big public parties, it's mostly about home and family." },
    ],
  },

  {
    id: "whirling-dervishes-konya",
    name: "Şeb-i Arus (Whirling Dervishes Festival)",
    shortName: "Şeb-i Arus",
    city: "Konya",
    country: "Turkey",
    continent: "Asia",
    category: "Sufi Ceremony",
    categoryIcon: "🌀",
    gradient: "from-indigo-700 via-purple-700 to-rose-700",
    months: [12],
    dateLabel: "Dec 7 – 17, 2026",
    durationDays: 11,
    crowdLevel: "Medium",
    costLevel: "$$",
    bestFor: ["Spirituality", "Music", "History", "Ceremony & ritual"],
    description:
      "Over eleven nights, the Mevlana Cultural Center in Konya hosts Sufi music and the Sema - the ceremonial whirling of Mevlevi dervishes in flowing white robes - building to December 17, the anniversary of the poet-mystic Rumi's death.",
    significance:
      "Rumi called death a 'wedding night' - a reunion with the Divine - and Şeb-i Arus ('night of union') has commemorated his passing since 1273. His son and a close disciple founded the Mevlevi Sufi order after his death, and the Sema's four stages, from shedding a black cloak to the trance-like whirling itself, still follow the same symbolic structure practiced for over 700 years.",
    highlights: [
      "The Sema ceremony itself - dervishes whirling in white robes at the Mevlana Cultural Center",
      "Turkish Sufi music and mesnevi (Rumi's poetry) readings preceding the ceremony",
      "The climactic December 17 anniversary ceremony",
    ],
    tips: [
      "Book tickets online well ahead - the December 17 anniversary date sells out fastest.",
      "This is a living spiritual ceremony, not a performance - stay silent throughout, and check the venue's photography policy before your visit.",
      "Konya hotels fill up during festival week; book early.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Turkish_whirling_dervishes_of_Mevlevi_Order,_bowing_in_unison_during_the_Sema_ceremony.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Elif T.", rating: 5, year: 2025, comment: "Utterly hypnotic - the silence in the hall during the whirling was as powerful as the ceremony itself." },
      { author: "James O.", rating: 4, year: 2024, comment: "Booked tickets for December 17 specifically and it was worth targeting the anniversary date exactly." },
      { author: "Selin K.", rating: 5, year: 2024, comment: "Respect the no-photography rule if the venue asks - it keeps the ceremony feeling genuine rather than staged for tourists." },
      { author: "Marco V.", rating: 4, year: 2023, comment: "Pair it with a visit to the Mevlana Museum earlier in the day for context before the evening ceremony." },
    ],
  },

  {
    id: "cape-verde-carnival",
    name: "Cape Verde Carnival",
    shortName: "Cape Verde Carnival",
    city: "Mindelo",
    country: "Cape Verde",
    continent: "Africa",
    category: "Carnival",
    categoryIcon: "🎉",
    gradient: "from-fuchsia-600 via-rose-600 to-amber-500",
    months: [2],
    dateLabel: "Around Shrove Tuesday - expected Feb 9, 2027",
    durationDays: 7,
    crowdLevel: "Medium",
    costLevel: "$",
    bestFor: ["Music & dance", "Photography", "Local culture"],
    description:
      "Mindelo's carnival fills the streets with samba-school-style costume parades, feathered floats, and morna and coladeira music, alongside the uniquely Cape Verdean 'Mandinga' - men covered in black oil playing spear-carrying warriors in a nod to African ancestral memory.",
    significance:
      "Introduced via the Portuguese Entrudo tradition in the 18th century and reshaped over the 20th century by heavy Brazilian influence, Mindelo's carnival is so vivid that locals - including singer Cesária Évora - nicknamed the city 'a little Brazil.' It remains the clearest annual expression of São Vicente's identity as Cape Verde's cultural capital.",
    highlights: [
      "Costume parades by historic carnival groups founded in the early 20th century",
      "Mandinga - oil-covered 'warrior' performers reclaiming African heritage",
      "Live morna, coladeira, and funaná music throughout the town",
    ],
    tips: [
      "Parades are free to watch from the street - arrive early on the main avenue for a good spot.",
      "Book Mindelo accommodation well ahead; hotels fill up and prices rise during carnival week.",
      "Keep a normal eye on belongings in the dense parade crowds, as with any big street festival.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Carnavalmindelo.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Ana P.", rating: 5, year: 2025, comment: "So much smaller and friendlier than Rio but with the same infectious energy - and you can actually get close to the parade." },
      { author: "Kwame O.", rating: 4, year: 2024, comment: "The Mandinga performers were the most striking part for me - a completely different tradition from the samba costumes." },
      { author: "Ines V.", rating: 5, year: 2024, comment: "Live music on every corner of Mindelo that week, not just at the main parade - worth wandering off the route." },
      { author: "Rob N.", rating: 4, year: 2023, comment: "Booked a guesthouse a week out and got lucky - I'd reserve earlier next time given how fast Mindelo fills up." },
    ],
  },

  {
    id: "hogmanay",
    name: "Hogmanay",
    shortName: "Hogmanay",
    city: "Edinburgh",
    country: "Scotland, UK",
    continent: "Europe",
    category: "New Year",
    categoryIcon: "🎆",
    gradient: "from-slate-700 via-indigo-700 to-sky-500",
    months: [12, 1],
    dateLabel: "Dec 29, 2026 – Jan 1, 2027",
    durationDays: 4,
    crowdLevel: "Extreme",
    costLevel: "$$$",
    bestFor: ["Music", "Fireworks", "Nightlife", "Tradition"],
    description:
      "Edinburgh's multi-day New Year festival opens with a torchlit procession of tens of thousands through the Old Town, led by pipers and Shetland's Up Helly Aa Vikings, and builds to a huge Princes Street street party with live bands and a midnight fireworks display launched from the Castle.",
    significance:
      "With roots in Norse winter solstice tradition, Hogmanay became Scotland's dominant midwinter holiday after Presbyterian reformers suppressed Christmas celebrations for nearly 400 years. The modern organized festival dates only to 1993, but by 1996 its street party was Guinness-recognized as the world's largest New Year celebration.",
    highlights: [
      "Torchlight Procession through the Old Town with Viking guizers from Shetland",
      "Midnight fireworks from Edinburgh Castle over Princes Street",
      "Street Party with mass 'Auld Lang Syne' singing at midnight",
    ],
    tips: [
      "Book tickets for the Street Party and Concert in the Gardens months ahead - both sell out.",
      "Dress for near-freezing, windy conditions and arrive early, as popular viewing spots fill up and gates close at capacity.",
      "Under-12s aren't permitted at the ticketed Street Party or Concert in the Gardens - plan family viewing spots elsewhere in the city.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/EdinburghNYE.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Fiona C.", rating: 5, year: 2025, comment: "The Torchlight Procession alone was worth the trip - thousands of flames moving through the Old Town in the dark." },
      { author: "Marcus B.", rating: 4, year: 2024, comment: "Book the Street Party ticket the moment it's released; we nearly missed out waiting even two weeks." },
      { author: "Grace L.", rating: 5, year: 2024, comment: "Fireworks off the Castle at midnight while singing Auld Lang Syne with thousands of strangers - genuinely moving." },
      { author: "Dan P.", rating: 3, year: 2023, comment: "Bring much warmer clothes than you think you need - standing outside for hours in Scottish December wind is no joke." },
    ],
  },

  {
    id: "sao-joao-porto",
    name: "Festa de São João",
    shortName: "Festa de São João",
    city: "Porto",
    country: "Portugal",
    continent: "Europe",
    category: "Midsummer Festival",
    categoryIcon: "🔨",
    gradient: "from-sky-500 via-cyan-500 to-emerald-500",
    months: [6],
    dateLabel: "Jun 23 – 24, 2027",
    durationDays: 1,
    crowdLevel: "Extreme",
    costLevel: "$",
    bestFor: ["Food", "Nightlife", "Music", "Local tradition"],
    description:
      "All night on June 23, Porto turns into one giant street party: grilled sardines smoke on every corner, illuminated paper lanterns rise over the Douro, bonfires are jumped, and strangers gently bop each other on the head with squeaky plastic hammers, all building to a midnight fireworks show over the river.",
    significance:
      "Recorded in Porto since at least the 14th century, the festival fuses a pre-Christian midsummer solstice tradition with the Catholic feast of St. John the Baptist. Even the now-iconic plastic hammer is a modern touch, invented in the 1960s by a local factory owner as a playful replacement for the older custom of swatting passersby with leek flower stalks.",
    highlights: [
      "Releasing illuminated paper sky lanterns over the Douro at night",
      "Being (harmlessly) bopped on the head with a plastic hammer by strangers on Rua de Santa Catarina",
      "Grilled sardines and bonfire-jumping along the Ribeira waterfront",
    ],
    tips: [
      "Book Porto accommodation well ahead - this is the city's single busiest night of the year.",
      "The Ribeira district gets extremely packed after midnight; keep valuables secure in the crowds.",
      "Buy a plastic hammer from any street vendor and join in rather than just receive - it's all in good fun.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Festa_de_Sao_Joao_(Porto).jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Rita M.", rating: 5, year: 2025, comment: "Floating lanterns over the Douro at midnight while getting bonked with plastic hammers - Porto's best night of the year, no contest." },
      { author: "Chris E.", rating: 4, year: 2024, comment: "Booked our hotel two months ahead and still paid a premium - reserve even earlier if you can." },
      { author: "Joana S.", rating: 5, year: 2024, comment: "Grilled sardines from a street stall in Ribeira with the fireworks over the river - simple and perfect." },
      { author: "Tom B.", rating: 4, year: 2023, comment: "Incredibly crowded after midnight - hold onto your bag and expect very slow going through the narrow streets." },
    ],
  },

  {
    id: "juhannus-finland",
    name: "Juhannus (Midsummer)",
    shortName: "Juhannus",
    city: "Nationwide (esp. lakeside regions)",
    country: "Finland",
    continent: "Europe",
    category: "Midsummer Festival",
    categoryIcon: "🌲",
    gradient: "from-emerald-500 via-sky-400 to-amber-300",
    months: [6],
    dateLabel: "Jun 25 – 26, 2027",
    durationDays: 2,
    crowdLevel: "Low",
    costLevel: "$",
    bestFor: ["Nature", "Tradition", "Relaxation", "Local life"],
    description:
      "Finland empties out as people head to lakeside summer cottages to build and light tall birch bonfires (kokko) at dusk, take a sauna followed by a plunge into the lake, and gather quietly through the near-endless daylight of the country's white nights.",
    significance:
      "Rooted in ancient pagan solstice rituals meant to ward off evil spirits and protect the harvest, the kokko bonfire is one of Finland's oldest continuously practiced traditions. Since 1955 the holiday has been fixed to a Friday–Saturday weekend rather than a specific date, cementing it as the country's defining summer long weekend.",
    highlights: [
      "Lighting a lakeside kokko bonfire at dusk under the midnight sun",
      "The traditional sauna-then-lake-swim ritual",
      "Quiet white-night gatherings at countryside summer cottages",
    ],
    tips: [
      "Cities go unusually quiet as locals leave for the countryside - seek out a public bonfire event like Helsinki's Seurasaari if you don't have cottage access.",
      "Water-related accidents spike around Juhannus in Finland; take real care swimming after sauna and drinking.",
      "Book a lakeside cottage rental well ahead if you want the authentic countryside experience.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Seurasaari-2005-johannus2.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Emilia R.", rating: 5, year: 2025, comment: "The stillness of a lakeside cottage at midnight with the sun barely dipping below the horizon is something I still think about." },
      { author: "Jack S.", rating: 4, year: 2024, comment: "Went to the Seurasaari bonfire in Helsinki since we didn't have cottage access - a great public alternative." },
      { author: "Noora K.", rating: 5, year: 2024, comment: "Sauna then straight into the lake, exactly as the locals do it - cold, but you feel amazing after." },
      { author: "Ben T.", rating: 4, year: 2023, comment: "Don't expect much happening in Helsinki itself - the real Juhannus experience is out at the lakes." },
    ],
  },

  {
    id: "thorrablot-iceland",
    name: "Þorrablót",
    shortName: "Þorrablót",
    city: "Nationwide",
    country: "Iceland",
    continent: "Europe",
    category: "Midwinter Feast",
    categoryIcon: "🦈",
    gradient: "from-slate-600 via-cyan-700 to-indigo-800",
    months: [1, 2],
    dateLabel: "Þorri begins Jan 22, 2027, with feasts running through mid-February",
    durationDays: 30,
    crowdLevel: "Low",
    costLevel: "$$",
    bestFor: ["Food", "Local tradition", "Small groups"],
    description:
      "Communities, workplaces, and families gather for feasts of þorramatur - fermented shark (hákarl), singed sheep's head, smoked lamb, and rye bread - washed down with the schnapps-like brennivín, mixing genuine old tradition with plenty of toasting and singing.",
    significance:
      "An old Norse midwinter custom suppressed after Iceland's Christianization around 1000 AD, Þorrablót was deliberately revived in 1873 by nationalist Icelandic students as part of the push for independence from Denmark, and grew into a widespread modern tradition through the 20th century. Hákarl itself began as a survival food - fresh Greenland shark is toxic and had to be fermented for months to become safely edible.",
    highlights: [
      "Trying hákarl (fermented shark) and brennivín as a rite of passage",
      "Community þorrablót halls with singing, speeches, and shared feasting",
      "Cozy midwinter timing that pairs well with aurora-viewing trips",
    ],
    tips: [
      "It's mostly a private or workplace tradition - look for restaurant þorramatur menus rather than expecting a big public festival to walk into.",
      "January–February is Iceland's stormiest stretch; rent a 4x4 with winter tires and only drive in daylight.",
      "Chase the hákarl immediately with brennivín, as locals do - it has a strong ammonia smell that catches first-timers off guard.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Thorramatur.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Björn A.", rating: 4, year: 2025, comment: "Found a restaurant þorramatur menu in Reykjavik since we had no local hall invite - a good way in as a visitor." },
      { author: "Laura M.", rating: 3, year: 2024, comment: "The hákarl really is as intense as everyone warns - glad I had the brennivín ready right after." },
      { author: "Gunnar H.", rating: 5, year: 2024, comment: "Being invited to a friend's family þorrablót was a real privilege - so much singing and toasting." },
      { author: "Priya D.", rating: 4, year: 2023, comment: "Combined it with a few days of aurora hunting - the cozy midwinter timing works really well together." },
    ],
  },

  {
    id: "wianki-poland",
    name: "Wianki (Midsummer Wreath Festival)",
    shortName: "Wianki",
    city: "Kraków",
    country: "Poland",
    continent: "Europe",
    category: "Midsummer Festival",
    categoryIcon: "🌼",
    gradient: "from-emerald-500 via-lime-400 to-sky-400",
    months: [6],
    dateLabel: "Expected mid-to-late June 2027 (exact date set closer to the solstice)",
    durationDays: 1,
    crowdLevel: "High",
    costLevel: "$",
    bestFor: ["Music", "Tradition", "Photography", "Free events"],
    description:
      "As dusk falls on the Vistula riverbanks near Wawel Hill, young women float handwoven flower wreaths downriver to divine their romantic fortune, while open-air concerts by major Polish musicians and a big fireworks display over the water fill the rest of the night.",
    significance:
      "Wianki descends from the pagan Slavic solstice festival Noc Kupały, honoring sun, fire, water, and fertility; after Christianization the same night became St. John's Eve while keeping its older wreath-floating and bonfire-jumping customs. Kraków's city hall has run the modern mass version of the festival since 1992.",
    highlights: [
      "Floating a handmade flower wreath on the Vistula at dusk",
      "Fireworks over the river near Wawel Castle",
      "Free open-air concerts by major Polish artists on the riverside stage",
    ],
    tips: [
      "Arrive early for a spot along the riverside boulevards near Wawel - it's standing-room only close to the main stage by evening.",
      "It's a free public event with no tickets needed, but confirm the exact date on Kraków's city cultural calendar close to June, as it shifts slightly year to year.",
      "Combine it with an afternoon at Wawel Castle and the Old Town, since the festival itself doesn't start until evening.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Wianki_na_Wi%C5%9Ble_(9220829955).jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Kasia W.", rating: 5, year: 2025, comment: "Watching hundreds of little wreaths drift down the river at dusk with Wawel Castle lit up behind them was beautiful." },
      { author: "Alex F.", rating: 4, year: 2024, comment: "Got there an hour before the fireworks and still had to squeeze in - come earlier than you think you need to." },
      { author: "Marta O.", rating: 5, year: 2024, comment: "Free, joyful, and a great excuse to spend the whole day around Wawel Hill before the evening festival." },
      { author: "Liam G.", rating: 4, year: 2023, comment: "Checked the city's website a week before for the exact date since it moves around the solstice slightly." },
    ],
  },

  {
    id: "busojaras",
    name: "Busójárás",
    shortName: "Busójárás",
    city: "Mohács",
    country: "Hungary",
    continent: "Europe",
    category: "Masked Carnival",
    categoryIcon: "👹",
    gradient: "from-stone-700 via-amber-700 to-red-800",
    months: [2],
    dateLabel: "Around Shrove Tuesday - expected Feb 4–9, 2027",
    durationDays: 6,
    crowdLevel: "Medium",
    costLevel: "$",
    bestFor: ["History", "Photography", "Folk tradition"],
    description:
      "Hundreds of 'busós' in sheepskin cloaks and individually hand-carved wooden monster masks cross the Danube by rowboat at dusk and parade through Mohács with horse-drawn wagons and noisemakers, ending in the ritual burning of a coffin symbolizing winter.",
    significance:
      "Practiced by the Šokci, an ethnic Croatian community long settled around Mohács, the tradition is popularly linked to a legend of villagers scaring off Ottoman forces after the 1526 Battle of Mohács - though the earliest written record dates only to the late 1700s. UNESCO has recognized it as Intangible Cultural Heritage, and it now stands as a broader symbol of the town and the end of winter.",
    highlights: [
      "Hundreds of masked busós crossing the Danube by rowboat at dusk",
      "The main procession of monster-masked figures with horse-drawn wagons",
      "The symbolic burning of a winter coffin on a bonfire in the main square",
    ],
    tips: [
      "Mohács has limited hotel capacity - book early, or day-trip from nearby Pécs or Budapest.",
      "Target Carnival Sunday specifically if you can only attend one day - it draws the biggest crowds and busó turnout.",
      "February along the Danube embankment is cold and often muddy; waterproof boots help more than you'd expect.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/2022_Moh%C3%A1cs_Bus%C3%B3j%C3%A1r%C3%A1s.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Zsofia N.", rating: 5, year: 2025, comment: "Watching the busós row across the Danube in full mask at dusk was eerie and wonderful at once." },
      { author: "Peter G.", rating: 4, year: 2024, comment: "Day-tripped from Pécs, which worked well since Mohács itself has few rooms during the festival." },
      { author: "Anna B.", rating: 5, year: 2024, comment: "Every mask is individually carved and totally different - worth getting close to the craft stalls, not just the parade." },
      { author: "Ryan C.", rating: 4, year: 2023, comment: "Went specifically on Carnival Sunday on local advice and it paid off - the busó turnout was much bigger than the weekday events." },
    ],
  },

  {
    id: "san-fermin",
    name: "San Fermín (Running of the Bulls)",
    shortName: "San Fermín",
    city: "Pamplona",
    country: "Spain",
    continent: "Europe",
    category: "Running of the Bulls",
    categoryIcon: "🐂",
    gradient: "from-red-700 via-rose-600 to-amber-400",
    months: [7],
    dateLabel: "Jul 6 – 14, 2027",
    durationDays: 9,
    crowdLevel: "Extreme",
    costLevel: "$$$",
    bestFor: ["Adventure", "Nightlife", "Tradition", "Group travel"],
    description:
      "Nine days built around the daily 8am encierro, where runners sprint ahead of six bulls through barricaded streets to the bullring, followed by evening bullfights, giant-figure parades, fireworks, and nonstop street partying - everyone dressed in white with a red neckerchief.",
    significance:
      "Bull-running began in the 14th century as a practical way for herders to drive cattle to market, evolving into young men racing ahead for sport; the celebration moved to July 1592 for better weather. Ernest Hemingway's 1926 novel The Sun Also Rises made it famous worldwide, and it now draws over a million visitors to a city of under 200,000.",
    highlights: [
      "The 8am encierro itself through Santo Domingo, the Town Hall square, and Estafeta street",
      "The opening chupinazo rocket launch in Plaza Consistorial on July 6",
      "The closing midnight 'Pobre de Mí' candlelit farewell song on July 14",
    ],
    tips: [
      "Book accommodation 6+ months ahead, or stay in nearby Logroño or Zaragoza and day-trip in.",
      "The danger is real, not hype - only run if sober and sure-footed, and know an escape route; most injuries come from falls and trampling, not the bulls themselves.",
      "Guard against pickpockets in the dense crowds - carry only minimal cash and leave valuables at your hotel.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Sanfermines_Vaquillas_Pamplona_08.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Iker M.", rating: 5, year: 2025, comment: "Watched from a balcony rather than running and still felt the adrenaline of the crowd roaring as the bulls passed below." },
      { author: "Grace P.", rating: 4, year: 2024, comment: "Booked a room in Logroño and took the early train in - worked out much cheaper than fighting for a Pamplona hotel." },
      { author: "Diego S.", rating: 5, year: 2024, comment: "The chupinazo opening was pure joyful chaos - everyone in white, soaked in sangria, singing together." },
      { author: "Owen K.", rating: 3, year: 2023, comment: "Only consider running if you're genuinely fit and sober - I saw more people hurt falling than by the bulls themselves." },
    ],
  },

  {
    id: "semana-santa-seville",
    name: "Semana Santa (Holy Week)",
    shortName: "Semana Santa - Seville",
    city: "Seville",
    country: "Spain",
    continent: "Europe",
    category: "Religious Procession",
    categoryIcon: "🕯️",
    gradient: "from-purple-800 via-red-800 to-amber-600",
    months: [3, 4],
    dateLabel: "Mar 21 – 28, 2027",
    durationDays: 8,
    crowdLevel: "Extreme",
    costLevel: "$$$",
    bestFor: ["Spirituality", "History", "Photography", "Tradition"],
    description:
      "Sixty-plus robed brotherhoods parade ornate floats of Christ and the Virgin Mary through Seville's streets in solemn, hours-long processions, hooded nazarenos carrying candles, while flamenco-style saetas are sometimes sung from balconies as the floats pass below.",
    significance:
      "Rooted in centuries of Catholic devotion - the oldest active brotherhood, El Silencio, dates to 1340 - Semana Santa is one of Spain's most important religious and cultural events, its hooded nazareno robes descended from penitents' garb of the Inquisition era.",
    highlights: [
      "La Madrugá - the overnight Holy Thursday-to-Friday processions, the emotional peak of the week",
      "Hearing an impromptu saeta sung to a passing float from a balcony above",
      "Watching costaleros execute the swaying 'mecida' walk carrying multi-ton floats through narrow streets",
    ],
    tips: [
      "Book hotels in the historic centre 3-6 months ahead - rooms fill fast and prices spike, especially Thursday-Saturday.",
      "Plan sightseeing for mornings, since afternoons onward have streets closed for processions and cross-town movement gets very slow.",
      "Walking is far more reliable than taxis or buses, which get rerouted around procession routes.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/SemanaSantaSevillaLaLanzada.jpeg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Carmen R.", rating: 5, year: 2025, comment: "La Madrugá at 3am, candles and incense filling the street - nothing prepares you for how moving it is even as a non-Catholic visitor." },
      { author: "Will T.", rating: 4, year: 2024, comment: "Booked our apartment in January for a March trip and it was still tight - go early if you want the historic centre." },
      { author: "Isabel N.", rating: 5, year: 2024, comment: "A saeta rang out from a balcony just as a float passed below us - completely unplanned and unforgettable." },
      { author: "Marco D.", rating: 4, year: 2023, comment: "Plan your day around the procession schedule - we got stuck unable to cross town for almost two hours." },
    ],
  },

  {
    id: "patras-carnival",
    name: "Patras Carnival",
    shortName: "Patras Carnival",
    city: "Patras",
    country: "Greece",
    continent: "Europe",
    category: "Carnival",
    categoryIcon: "🎭",
    gradient: "from-blue-600 via-cyan-500 to-amber-400",
    months: [1, 2, 3],
    dateLabel: "Jan 17 – Mar 15, 2027 (Grand Parade ~Mar 14, 2027)",
    durationDays: 58,
    crowdLevel: "High",
    costLevel: "$$",
    bestFor: ["Music & dance", "Nightlife", "Group travel"],
    description:
      "Greece's largest carnival runs for weeks with masked balls, satirical floats, and street parties, climaxing on the final weekend with a Saturday night illuminated parade and a Sunday Grand Parade of elaborate floats, ending with the burning of the Carnival King effigy at the harbor.",
    significance:
      "Dating to 1829, when merchants held lavish post-independence balls, Patras Carnival absorbed Venetian and French carnival influences through the port city and blends ancient Dionysian revelry with pre-Lenten Orthodox tradition and strong local volunteer craftsmanship.",
    highlights: [
      "The Sunday Grand Parade of elaborate satirical floats through the city center",
      "The Saturday night illuminated parade and dancing",
      "The ceremonial burning of the Carnival King effigy at the harbor",
    ],
    tips: [
      "Book accommodation months ahead - central hotels fill by autumn for the following year's finale weekend.",
      "Consider the first finale weekend rather than the very last for a fuller experience with thinner crowds.",
      "Use a crossbody bag and set a group meeting point - big crowds mean real pickpocket risk.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/.The_Great_Parade.JPG", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Eleni K.", rating: 5, year: 2025, comment: "The Grand Parade floats are genuinely impressive craftsmanship - a whole different scale from a typical town carnival." },
      { author: "Nick B.", rating: 4, year: 2024, comment: "Went the weekend before the finale and still got the full atmosphere with much thinner crowds." },
      { author: "Sofia L.", rating: 4, year: 2024, comment: "Verify your Airbnb's actual location on a map - some 'central' listings are a long walk from downtown." },
      { author: "Rob F.", rating: 5, year: 2023, comment: "The harbor effigy burning at the very end was a great closing spectacle after weeks of buildup." },
    ],
  },

  {
    id: "corfu-easter",
    name: "Orthodox Easter in Corfu",
    shortName: "Corfu Orthodox Easter",
    city: "Corfu Town",
    country: "Greece",
    continent: "Europe",
    category: "Religious Festival",
    categoryIcon: "🏺",
    gradient: "from-red-600 via-purple-700 to-sky-500",
    months: [4, 5],
    dateLabel: "Holy Week ~Apr 26 – May 2, 2027",
    durationDays: 7,
    crowdLevel: "High",
    costLevel: "$$",
    bestFor: ["Spirituality", "Music", "Tradition", "Photography"],
    description:
      "Corfu's Holy Saturday morning turns from solemn to spectacular: after Good Friday's mournful philharmonic brass-band processions, locals hurl red-ribboned clay pots (botides) from balconies to shatter on the streets below at 11am as bells ring for the First Resurrection.",
    significance:
      "The botides custom descends from the island's Venetian era, when Venetians smashed old clay pots on New Year's Day as a symbol of renewal - Orthodox Corfiots adapted this into their midday Easter celebration, a distinctive blend of Orthodox faith and centuries of Venetian cultural influence found nowhere else in Greece.",
    highlights: [
      "The Holy Saturday botides smashing at 11am across Corfu Town's streets",
      "Philharmonic bands' mournful processions with the Epitaphios on Good Friday",
      "The midnight Resurrection service and fireworks over a purple-lit Liston square",
    ],
    tips: [
      "Book ferries and flights early - Easter is one of the island's busiest travel periods and prices spike.",
      "Stay in or near Corfu Town since nearly all major events happen there.",
      "Arrive early to claim a spot for the botides - the square gets extremely crowded by Holy Saturday morning.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Easter_Botides_Pentofanaro_Sq._Holy_Saturday_Corfu_2026-04-11_(1).jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Spyros M.", rating: 5, year: 2025, comment: "Pots shattering across the street right as the bells rang was such a specific, joyful shock - nothing else in Greece is like it." },
      { author: "Helen W.", rating: 4, year: 2024, comment: "Booked our ferry two months out and prices had already climbed - earlier is better for this one." },
      { author: "Yannis T.", rating: 5, year: 2024, comment: "The Good Friday brass band processions were unexpectedly beautiful - such a mournful, moving sound through the old town." },
      { author: "Claire O.", rating: 4, year: 2023, comment: "Staked out a balcony-view spot an hour early for the botides and it paid off completely." },
    ],
  },

  {
    id: "st-patricks-dublin",
    name: "St Patrick's Festival",
    shortName: "St Patrick's Festival",
    city: "Dublin",
    country: "Ireland",
    continent: "Europe",
    category: "National Festival",
    categoryIcon: "☘️",
    gradient: "from-emerald-600 via-green-500 to-lime-400",
    months: [3],
    dateLabel: "~Mar 13 – 17, 2027",
    durationDays: 5,
    crowdLevel: "Extreme",
    costLevel: "$$",
    bestFor: ["Music", "Family travel", "Tradition", "Free events"],
    description:
      "A multi-day cultural festival of concerts, theatre, dance, and family programming across Dublin, climaxing in the National St Patrick's Day Parade on March 17 as marching bands and pageant floats move from Parnell Square down O'Connell Street and through the south city.",
    significance:
      "Established in 1996, the festival grew from a single-day parade into one of the world's biggest cultural celebrations of Irish identity, with a reported global media reach of over 600 million people, anchored to the feast day of Ireland's patron saint.",
    highlights: [
      "The Parade itself - pageantry and international marching bands along O'Connell Street",
      "The free Family Village at Wood Quay Amphitheatre",
      "Citywide concerts, theatre, and visual arts programming beyond the parade",
    ],
    tips: [
      "Book accommodation months ahead - central Dublin hotel prices triple or more during the festival.",
      "Arrive at least an hour early for a parade viewing spot; Dame Street or Patrick Street are less packed than O'Connell Street itself.",
      "The parade is free and roughly two hours long - dress for Irish March weather and expect transport rerouting.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/St_Patrick's_Day_2012_-_04.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Siobhan K.", rating: 5, year: 2025, comment: "The Family Village at Wood Quay was a great lower-key alternative to the packed parade route with kids." },
      { author: "Mark D.", rating: 4, year: 2024, comment: "Watched from Dame Street instead of O'Connell Street and had way more breathing room for the same parade." },
      { author: "Aoife R.", rating: 5, year: 2024, comment: "The festival is so much more than the parade - we caught a brilliant free concert the night before." },
      { author: "Tom G.", rating: 3, year: 2023, comment: "Hotel prices were shocking by the time we booked in February - go earlier than you think you need to." },
    ],
  },

  {
    id: "beltane-edinburgh",
    name: "Beltane Fire Festival",
    shortName: "Beltane Fire Festival",
    city: "Edinburgh",
    country: "Scotland, UK",
    continent: "Europe",
    category: "Fire Festival",
    categoryIcon: "🔥",
    gradient: "from-orange-600 via-red-700 to-neutral-900",
    months: [4, 5],
    dateLabel: "Apr 30, 2027",
    durationDays: 1,
    crowdLevel: "High",
    costLevel: "$",
    bestFor: ["Performance art", "Photography", "Nightlife", "Tradition"],
    description:
      "After dark on Calton Hill, some 300 volunteer performers - drummers, acrobats, body-painted characters, and fire performers - enact the symbolic story of the May Queen reviving the Green Man to bring in summer, in an immersive, promenade-style performance rather than a seated show.",
    significance:
      "Revived in 1988 by a small group drawing on the ancient Gaelic fire festival marking the start of summer, Beltane grew from around 50 attendees to over 10,000, partly as a deliberate community effort to reclaim Calton Hill from its former reputation as an unsafe area.",
    highlights: [
      "The Green Man and May Queen procession and central ritual performance",
      "Fire performances and drumming troupes moving across the hill",
      "Body-painted 'Red Men' and other characters interacting directly with the crowd",
    ],
    tips: [
      "Buy tickets only from the official seller well ahead - the event sells out and there's no legitimate resale.",
      "Wear sturdy footwear and bring a torch - Calton Hill's ground is uneven and slippery when wet.",
      "Leave glass containers and large bags at home, and agree on a group meeting point given the dark, crowded site.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/BeltaneFireFest.JPG", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Isla F.", rating: 5, year: 2025, comment: "Completely unlike any other festival I've been to - more immersive theatre and ritual than a typical street party." },
      { author: "Sam R.", rating: 4, year: 2024, comment: "Bought tickets the day they went on sale - friends who waited a week missed out entirely." },
      { author: "Callum M.", rating: 5, year: 2024, comment: "Wore proper boots on advice from a local and was glad - the hill gets genuinely muddy and uneven in the dark." },
      { author: "Priya S.", rating: 4, year: 2023, comment: "Affordable compared to most festivals on this list and genuinely strange and beautiful - go in with an open mind." },
    ],
  },

  {
    id: "maslenitsa",
    name: "Maslenitsa",
    shortName: "Maslenitsa",
    city: "Moscow & nationwide",
    country: "Russia",
    continent: "Europe",
    category: "Folk Festival",
    categoryIcon: "🥞",
    gradient: "from-amber-400 via-yellow-500 to-orange-600",
    months: [2, 3],
    dateLabel: "Mar 8 – 14, 2027",
    durationDays: 7,
    crowdLevel: "Medium",
    costLevel: "$",
    bestFor: ["Food", "Folk tradition", "Family travel"],
    description:
      "A week-long pre-Lent folk festival built around eating bliny (thin pancakes) with butter, caviar, or jam, alongside markets, folk concerts, sledding, and troika rides, ending on Forgiveness Sunday with the ceremonial burning of a large straw effigy representing winter.",
    significance:
      "Rooted in pre-Christian Slavic paganism as a spring fertility rite, Maslenitsa was repositioned after Russia's Christianization as the final week of indulgence before Great Lent, fusing pagan sun-worship symbolism - the round, golden pancake - with Orthodox liturgical timing.",
    highlights: [
      "Burning the winter effigy on Forgiveness Sunday",
      "Communal bliny feasting with a wide range of toppings all week",
      "Fistfights, games, and troika sleigh rides in public squares",
    ],
    tips: [
      "Moscow's Manezhnaya Square and Sparrow Hills host the largest official events - arrive early on burning day.",
      "Check current visa and entry requirements and travel advisories for Russia well before booking.",
      "Dress in serious layers - late winter in Moscow is still bitterly cold and events are largely outdoors.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Moscow,_idol_of_Maslenitsa_on_Manezhnaya_Square_(39306085985).jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Olga P.", rating: 4, year: 2019, comment: "The bliny alone are worth the trip - every stall has a different topping and they're all delicious." },
      { author: "James H.", rating: 4, year: 2019, comment: "Manezhnaya Square on the final burning day was packed but well organized, with a real festive family atmosphere." },
      { author: "Anna S.", rating: 5, year: 2018, comment: "Watching the effigy burn while everyone sang together was more moving than I expected from a 'pancake festival.'" },
      { author: "Peter L.", rating: 4, year: 2018, comment: "Dress warmer than you think - we underestimated how cold standing outside for hours in early March would be." },
    ],
  },

  {
    id: "cologne-karneval",
    name: "Kölner Karneval (Cologne Carnival)",
    shortName: "Cologne Carnival",
    city: "Cologne",
    country: "Germany",
    continent: "Europe",
    category: "Carnival",
    categoryIcon: "🤡",
    gradient: "from-red-600 via-yellow-400 to-blue-600",
    months: [2],
    dateLabel: "Feb 4 – 10, 2027 (Rosenmontag Feb 8, 2027)",
    durationDays: 6,
    crowdLevel: "Extreme",
    costLevel: "$$",
    bestFor: ["Music & dance", "Costume", "Nightlife", "Group travel"],
    description:
      "Weeks of costumed parties and cabaret 'sessions' climax in the Rosenmontagszug - an 8km Rose Monday parade of elaborate floats and marching bands throwing an estimated 300 tonnes of sweets to crowds over a million strong - opening with Weiberfastnacht, when women symbolically seize power and cut men's ties.",
    significance:
      "Cologne's carnival blends medieval pre-Christian winter rites with pre-Lenten Catholic feasting; the modern organized parade dates to 1823, when the first Rosenmontag procession was staged partly as satirical protest against Prussian occupation, mocking Prussian military style through exaggerated costume.",
    highlights: [
      "The Rosenmontagszug parade itself, with floats and candy and flower throwing",
      "Weiberfastnacht's tie-cutting ritual and citywide 11:11 kickoff",
      "The Nubbel burning on Ash Wednesday, marking carnival's symbolic end",
    ],
    tips: [
      "Book accommodation many months ahead near the parade route, where hotel prices surge hardest.",
      "Expect heavy public drinking and very dense crowds - watch belongings and agree on a group meeting point in case phone networks get overloaded.",
      "Wear a costume to blend in - non-costumed visitors stand out, and waterproof footwear helps since February in Cologne is often wet.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Karneval_vor_dem_K%C3%B6lner_Rathaus.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Lukas B.", rating: 5, year: 2025, comment: "Weiberfastnacht's tie-cutting chaos at 11:11 was such a fun, specific tradition to stumble into as a visitor." },
      { author: "Nora F.", rating: 4, year: 2024, comment: "Rosenmontag is genuinely overwhelming in scale - over a million people, so plan your viewing spot early." },
      { author: "Tim W.", rating: 5, year: 2024, comment: "Wore a cheap costume from a local shop and instantly felt more part of it than the tourists in normal clothes." },
      { author: "Julia K.", rating: 3, year: 2023, comment: "Loved it but the drinking culture is intense - pace yourself if you want to actually see the parade clearly." },
    ],
  },

  {
    id: "nice-carnival",
    name: "Nice Carnival",
    shortName: "Nice Carnival",
    city: "Nice",
    country: "France",
    continent: "Europe",
    category: "Carnival",
    categoryIcon: "🌸",
    gradient: "from-pink-500 via-rose-400 to-amber-300",
    months: [2],
    dateLabel: "Feb 9 – 28, 2027",
    durationDays: 20,
    crowdLevel: "High",
    costLevel: "$$$",
    bestFor: ["Photography", "Family travel", "Music & dance"],
    description:
      "Nice's winter carnival features giant papier-mâché caricature floats in night and day parades, alongside the signature Bataille de Fleurs, where flower-covered floats and costumed performers toss around 100,000 real blooms into crowds along the Promenade des Anglais.",
    significance:
      "One of the world's oldest carnivals, first documented in 1294, Nice's modern Battle of Flowers dates to 1876, created originally as an elegant floral parade for wealthy winter tourists on the Côte d'Azur, leveraging the city's status as France's carnation-growing capital.",
    highlights: [
      "The Bataille de Fleurs flower-throwing parades along the Promenade des Anglais",
      "Illuminated night parades with the giant caricature floats",
      "The closing King of Carnival float-burning with fireworks over the Baie des Anges",
    ],
    tips: [
      "Buy grandstand tickets in advance for guaranteed parade viewing - free standing areas fill early with poor sightlines.",
      "February on the Côte d'Azur is mild but still cool and sometimes rainy - layer up for evening parades.",
      "Book Nice hotels early since the carnival overlaps with French school holidays, driving prices up.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Carnaval_de_Nice_-_bataille_de_fleurs_-_13.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Camille R.", rating: 5, year: 2025, comment: "Catching real flowers thrown from a passing float along the Promenade was such a joyful, sensory experience." },
      { author: "Ethan B.", rating: 4, year: 2024, comment: "Bought tribune seats after standing room was already packed the first day - worth the extra cost." },
      { author: "Manon L.", rating: 4, year: 2024, comment: "Booked our hotel in December for a February trip and prices had already started climbing - go earlier." },
      { author: "Alex P.", rating: 5, year: 2023, comment: "The night parade with illuminated floats was even more striking than the daytime flower battle for us." },
    ],
  },

  {
    id: "basel-fasnacht",
    name: "Basel Fasnacht",
    shortName: "Basel Fasnacht",
    city: "Basel",
    country: "Switzerland",
    continent: "Europe",
    category: "Carnival",
    categoryIcon: "🏮",
    gradient: "from-slate-800 via-amber-500 to-red-600",
    months: [2],
    dateLabel: "Feb 15 (4am) – Feb 18, 2027",
    durationDays: 3,
    crowdLevel: "High",
    costLevel: "$$",
    bestFor: ["Tradition", "Photography", "Music"],
    description:
      "Exactly 72 hours of carnival begin with the Morgestraich at precisely 4am Monday, when the old town's lights go dark and costumed 'Cliques' march through lit only by hand-carried illuminated lanterns, playing piccolo and drum marches with no amplified sound.",
    significance:
      "Dating to at least the 14th century, Basel's carnival survived active suppression during the 16th-century Protestant Reformation, persisting as secular folk tradition in an otherwise Reformed city. It starts the Monday after Ash Wednesday - opposite most other European carnival calendars - and is recognized on UNESCO's Intangible Cultural Heritage list.",
    highlights: [
      "The pitch-dark 4am Morgestraich lantern procession, the emotional peak of the festival",
      "The illuminated lantern exhibition at Münsterplatz after dark",
      "Satirical Schnitzelbängg performances and confetti-throwing daytime parades",
    ],
    tips: [
      "Position yourself in the old town well before 4am for the Morgestraich - it gets packed and hard to move through once it starts.",
      "Dress far warmer than you think you need for a 3-4am mid-February start.",
      "Book Basel lodging very early - the city is small relative to demand during these three days.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Morgestraich_Basler_Fasnacht_2013.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Sina W.", rating: 5, year: 2025, comment: "Standing in the pitch-dark old town as hundreds of lanterns appeared at exactly 4am was genuinely magical." },
      { author: "Chris L.", rating: 4, year: 2024, comment: "Booked a hotel a year out on a friend's advice - the city really is tiny relative to how many people come." },
      { author: "Nadia F.", rating: 4, year: 2024, comment: "The satirical Schnitzelbängg songs were lost on me without German, but the lanterns and drumming carried the night regardless." },
      { author: "Tom R.", rating: 5, year: 2023, comment: "Brought a flask of hot soup like the locals do - a small thing that made standing out in the cold much more bearable." },
    ],
  },

  {
    id: "binche-carnival",
    name: "Carnival of Binche",
    shortName: "Carnival of Binche",
    city: "Binche",
    country: "Belgium",
    continent: "Europe",
    category: "Carnival",
    categoryIcon: "🍊",
    gradient: "from-orange-500 via-red-500 to-yellow-400",
    months: [2],
    dateLabel: "Feb 7 – 9, 2027",
    durationDays: 3,
    crowdLevel: "Medium",
    costLevel: "$",
    bestFor: ["Tradition", "Photography", "Small-town atmosphere"],
    description:
      "Local men called 'Gilles' dance through Binche's streets in wax masks, straw-padded suits, and towering ostrich-feather hats, throwing blood oranges to the crowd as gifts of good luck - considered a serious insult to throw one back.",
    significance:
      "With carnival roots reaching back to the 14th century, Binche was inscribed by UNESCO in 2003 among the first Masterpieces of the Oral and Intangible Heritage of Humanity, recognized for its unbroken transmission of costume-making, dance, and community ritual across generations.",
    highlights: [
      "The Gilles' orange-throwing grand parade on Shrove Tuesday afternoon",
      "The pre-dawn 'ramassage,' when Gilles gather house to house behind drummers before dawn",
      "Masked balls and street gatherings during the preceding 'Three Days'",
    ],
    tips: [
      "Binche is small - day-tripping from Brussels or Mons by train is often more comfortable than seeking scarce local lodging.",
      "Never throw oranges back at a Gille - it's considered genuinely offensive; just catch them or let them land.",
      "Arrive early to the central square for Tuesday's parade - space is limited relative to the town's small size.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/0_Binche_-_Les_Gilles_le_jour_du_mardi_gras_(1).JPG", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Aline D.", rating: 5, year: 2025, comment: "Catching an orange from a Gille felt like a small honor by the end of the parade - such a specific, charming tradition." },
      { author: "Ben H.", rating: 4, year: 2024, comment: "Day-tripped from Brussels and it worked perfectly - Binche itself has very little lodging during carnival." },
      { author: "Margot V.", rating: 5, year: 2024, comment: "The pre-dawn ramassage was worth setting an alarm for - hearing the drums approach in the dark streets was unforgettable." },
      { author: "Liam O.", rating: 4, year: 2023, comment: "Much smaller and more intimate than Cologne or Nice, in a good way - you can actually see everything up close." },
    ],
  },

  {
    id: "kings-day-netherlands",
    name: "King's Day (Koningsdag)",
    shortName: "King's Day",
    city: "Amsterdam",
    country: "Netherlands",
    continent: "Europe",
    category: "National Festival",
    categoryIcon: "🧡",
    gradient: "from-orange-500 via-orange-400 to-red-500",
    months: [4],
    dateLabel: "Apr 27, 2027",
    durationDays: 1,
    crowdLevel: "Extreme",
    costLevel: "$$$",
    bestFor: ["Music & dance", "Nightlife", "Local culture"],
    description:
      "The entire city turns into an 'orange sea' as nearly everyone wears orange, canals fill with thousands of decorated party boats, and the 'vrijmarkt' free market lets any citizen sell anything anywhere without a permit, while DJ stages and street parties fill parks and squares all day.",
    significance:
      "Originating in 1885 as a princess's birthday celebration and later Queen's Day, the holiday moved to King Willem-Alexander's birthday in 2013, functioning as a rare, government-sanctioned day of public disorder and commerce that reflects Dutch egalitarian and mercantile cultural values as much as monarchist sentiment.",
    highlights: [
      "Canal boat parties - a uniquely Amsterdam version of the celebration",
      "The vrijmarkt free market spanning the whole city",
      "DJ and live music street parties in Vondelpark and other major squares",
    ],
    tips: [
      "Book accommodation very far ahead - this is one of Amsterdam's busiest days of the year and prices spike hard.",
      "Book a canal boat slot weeks ahead if you want to join a party boat, or watch from bridges and quays for free.",
      "Expect serious public drinking and very crowded bridges - avoid bringing large bags and set a meeting point with your group.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Kings_Day_Amsterdam_2015_1.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Fenna B.", rating: 5, year: 2025, comment: "The canals packed with orange-clad party boats is a sight you just can't get anywhere else in the world." },
      { author: "Josh M.", rating: 4, year: 2024, comment: "Found great deals at the vrijmarkt from kids selling their old toys - such a charming, chaotic city-wide flea market." },
      { author: "Eva K.", rating: 4, year: 2024, comment: "Watched from a bridge for free rather than paying for a boat slot - still got the full atmosphere." },
      { author: "Sam D.", rating: 3, year: 2023, comment: "Incredibly crowded and loud all day - fun once, but not for anyone who dislikes big drinking crowds." },
    ],
  },

  {
    id: "osun-osogbo",
    name: "Osun-Osogbo Festival",
    shortName: "Osun-Osogbo Festival",
    city: "Osogbo",
    country: "Nigeria",
    continent: "Africa",
    category: "Religious Festival",
    categoryIcon: "🌊",
    gradient: "from-teal-600 via-emerald-500 to-yellow-500",
    months: [7, 8],
    dateLabel: "Jul 27 – Aug 7, 2026 (grand finale Aug 7)",
    durationDays: 12,
    crowdLevel: "Extreme",
    costLevel: "$",
    bestFor: ["Spirituality", "History", "Anthropology", "Photography"],
    description:
      "Over two weeks, Osogbo honors the river goddess Osun with royal purification rites, the lighting of a 500-year-old sixteen-point lamp, and a grand finale in which a young votary maid, the Arugba, carries sacred offerings on her head through the streets to the Osun Sacred Grove.",
    significance:
      "Tradition holds that migrant hunters founded Osogbo after Yeye Osun appeared from the river and offered protection and prosperity in exchange for an annual sacrifice - a covenant still renewed today. Austrian-born priestess Susanne Wenger spent 40 years rebuilding the grove's shrines with local artists, and UNESCO inscribed it as a World Heritage Site in 2005; Osun worship also spread to the Americas as Oxum in Brazilian Candomblé and Ochún in Cuban Santería.",
    highlights: [
      "The Arugba's procession carrying sacred offerings to the Osun Shrine",
      "The Ina Olojumerindinlogun - lighting of the 500-year-old sixteen-point lamp",
      "Susanne Wenger's monumental Orisha sculptures throughout the sacred grove",
    ],
    tips: [
      "Dress in white where possible - it's the expected, respectful color for the festival.",
      "Don't drink from or bathe in the Osun River itself; use bottled water and bring waterproof footwear for the rainy-season mud.",
      "Ask permission before photographing individuals up close or during active prayer, and stay out of areas restricted to initiates.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Osun_groove_Osogbo.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Folake A.", rating: 5, year: 2025, comment: "Watching the Arugba's procession move through the crowd toward the grove was overwhelming in the best way - genuine devotion, not a show." },
      { author: "Marcus T.", rating: 4, year: 2024, comment: "Hired a local guide for the grove, which helped enormously with understanding what we were seeing and behaving respectfully." },
      { author: "Bisi O.", rating: 5, year: 2024, comment: "The sacred grove itself, sculptures and all, is worth visiting even outside festival dates - but the festival brings it fully alive." },
      { author: "Daniel K.", rating: 4, year: 2023, comment: "Booked a guesthouse in Osogbo a couple of months out since prices and availability get tight close to the festival." },
    ],
  },

  {
    id: "homowo",
    name: "Homowo Festival",
    shortName: "Homowo",
    city: "Accra (Ga Mashie)",
    country: "Ghana",
    continent: "Africa",
    category: "Harvest Festival",
    categoryIcon: "🌾",
    gradient: "from-yellow-500 via-amber-600 to-red-600",
    months: [7, 8, 9],
    dateLabel: "Main Ga Mashie celebration expected mid-to-late August 2026 (each Ga town sets its own date)",
    durationDays: 1,
    crowdLevel: "Medium",
    costLevel: "$",
    bestFor: ["History", "Local culture", "Food", "Photography"],
    description:
      "Ga communities across Accra 'hoot at hunger' with a day of ritual sprinkling of kpokpoi (a corn and palm-oil dish) at doorsteps and shrines to honor ancestors, followed by a chief's procession with drumming, musket-firing, and a durbar of chiefs and elders.",
    significance:
      "Ga oral tradition holds that migrating ancestors survived a severe famine to reach the Accra coast, and Homowo - 'hooting at hunger' - commemorates their triumph over that hardship through thanksgiving and ancestor veneration, a tradition documented since at least the 1880s and still organized today by each Ga town's traditional council.",
    highlights: [
      "The Ga Mantse's procession from the Gbese Mantse Palace to Usher Fort, sprinkling kpokpoi en route",
      "Family doorstep and shrine offerings of kpokpoi at dawn",
      "The durbar of chiefs and elders with speeches on unity and peace",
    ],
    tips: [
      "Check the Ga Traditional Council's announcement closer to the date - the exact Saturday is set annually, not fixed on a calendar.",
      "Dress modestly and respectfully; avoid black and red, which carry funeral associations rather than harvest ones.",
      "Wait to be offered kpokpoi rather than helping yourself - it's ritually sprinkled for ancestors before being shared with the living.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Accra_Homowo_um1900_300dpi.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Adjoa M.", rating: 5, year: 2025, comment: "Being offered kpokpoi by a family we'd just met in Jamestown was such a warm, generous introduction to the day." },
      { author: "Kevin R.", rating: 4, year: 2024, comment: "The chief's procession to Usher Fort with drumming and musket fire was a real spectacle - arrive early for a good spot." },
      { author: "Nana Y.", rating: 5, year: 2024, comment: "Checked the local news in early August for the confirmed date since it isn't fixed on a normal calendar." },
      { author: "Sarah L.", rating: 4, year: 2023, comment: "Combined it with the Chale Wote street art festival happening around the same time - a great pairing in Jamestown." },
    ],
  },

  {
    id: "voodoo-festival-benin",
    name: "Vodun Days (National Vodun Day)",
    shortName: "Vodun Days",
    city: "Ouidah",
    country: "Benin",
    continent: "Africa",
    category: "Religious Festival",
    categoryIcon: "🐍",
    gradient: "from-purple-800 via-red-800 to-yellow-600",
    months: [1],
    dateLabel: "Jan 8 – 10, 2027",
    durationDays: 3,
    crowdLevel: "High",
    costLevel: "$$$",
    bestFor: ["Spirituality", "History", "Anthropology", "Music"],
    description:
      "Ouidah's Route des Esclaves and Python Temple host masked Egungun and Zangbeto processions, drumming that induces spirit possession among Vodun initiates, and a Grand Vodun Ceremony on January 10 attended by national dignitaries, alongside beach concerts and a craft market.",
    significance:
      "Vodun is an indigenous spiritual system of the Fon and Aja peoples formalized under the historic Kingdom of Dahomey; Ouidah itself was once one of the world's largest slave-trading ports, and enslaved practitioners carried Vodun across the Atlantic, giving rise to Haitian Vodou, Brazilian Candomblé, and Cuban Santería. Benin declared January 10 a national holiday in 1996, giving Vodun formal parity with Christian and Muslim observances.",
    highlights: [
      "Egungun masquerades at Place Maro, believed to channel ancestral spirits",
      "Zangbeto 'guardians of the night' whirling masquerade dances at the old French fort",
      "The Python Temple, sacred to the town's founding legend, beside the Slave Route memorial",
    ],
    tips: [
      "Go with a licensed local guide - the density of sacred sites and ritual protocol makes independent visits difficult, and Benin offers a simplified e-visa.",
      "Always ask permission before photographing ceremonies or individuals, and stop immediately if photography is refused, especially around trance states.",
      "Never touch a Zangbeto performer or the temple's pythons - both are treated as inhabited by real spiritual presence, not costume or display.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Vodunsi.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Kokou A.", rating: 5, year: 2025, comment: "Watching Egungun masquerades at Place Maro with the president in attendance made clear how central this day is to Benin's identity, not a tourist show." },
      { author: "Rachel N.", rating: 4, year: 2024, comment: "Booked through a specialist tour operator who handled all the etiquette and logistics - made a huge difference navigating such a sacred event respectfully." },
      { author: "Bertin K.", rating: 5, year: 2024, comment: "The Python Temple right next to the old slave route hit hard emotionally - layers of history in one small town." },
      { author: "Grace P.", rating: 4, year: 2023, comment: "Asked before every photo and was almost always welcomed warmly once I did - a little respect goes a long way here." },
    ],
  },

  {
    id: "gerewol",
    name: "Gerewol",
    shortName: "Gerewol",
    city: "In-Gall (Agadez Region)",
    country: "Niger",
    continent: "Africa",
    category: "Courtship Ritual",
    categoryIcon: "💃",
    gradient: "from-amber-600 via-orange-600 to-red-700",
    months: [9, 10],
    dateLabel: "Expected mid-to-late September 2026 (exact date set closer to the time, based on the rains)",
    durationDays: 7,
    crowdLevel: "Low",
    costLevel: "$$$$",
    bestFor: ["Anthropology", "Photography", "Once-in-a-lifetime"],
    description:
      "At the end of the rainy season, Wodaabe nomadic herders gather at the Cure Salée salt pastures, where young men spend hours painting elaborate makeup and dress in feathers and beads to perform the Yaake and Geerewol line dances - rolling their eyes and baring their teeth - while young women judge and choose the most captivating dancer.",
    significance:
      "The Wodaabe, a nomadic Fulani subgroup, treat Gerewol as a genuine, socially sanctioned mate-selection ritual, not performance for outsiders - a woman drawn to a dancer's beauty or 'togu' (charm) may choose to marry or elope with him. The event became internationally known largely through Western documentaries and photography, transforming a regional pastoralist practice into a globally recognized cultural spectacle.",
    highlights: [
      "The Yaake dance, where men display prized traits - height, white eyes, white teeth - through hours of ritual movement",
      "The Geerewol line dance directly judged by a panel of young unmarried women",
      "The Cure Salée gathering itself, where Wodaabe and Tuareg herders reunite after months dispersed across the desert",
    ],
    tips: [
      "Check current travel advisories carefully - Niger has carried a 'Do Not Travel' rating with real kidnapping risk in the Agadez region; many travelers now instead join the parallel Gerewol gathering in Chad, which has notably better security.",
      "Go only through a specialized, security-briefed tour operator - independent access is not realistic given remoteness, language, and (in Niger) mandatory armed escorts.",
      "Ask permission before photographing individuals, especially women, and treat the women's judging process as genuine and consequential rather than a photo opportunity.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/1997_274-5_Gerewol.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Amina B.", rating: 5, year: 2019, comment: "Hours of eye-rolling, chanting dance in extreme heat - I've never seen anything like the Yaake before or since." },
      { author: "Henri D.", rating: 4, year: 2019, comment: "Went with a specialist operator who handled every logistic and briefed us thoroughly on etiquette beforehand - essential for a trip like this." },
      { author: "Zara Q.", rating: 5, year: 2018, comment: "This is a real courtship ritual, not a show for cameras - treating it that way completely changed how I experienced it." },
      { author: "Paul V.", rating: 4, year: 2018, comment: "We ended up joining the Chad gathering instead of Niger's on our operator's advice given the security situation - still an extraordinary experience." },
    ],
  },

  {
    id: "durbar-festival",
    name: "Durbar Festival (Hawan Sallah)",
    shortName: "Kano Durbar Festival",
    city: "Kano",
    country: "Nigeria",
    continent: "Africa",
    category: "Equestrian Pageantry",
    categoryIcon: "🐎",
    gradient: "from-red-700 via-amber-600 to-emerald-700",
    months: [3, 5],
    dateLabel: "Expected around Eid al-Fitr, ~Mar 9 – 10, 2027 (subject to moon-sighting confirmation)",
    durationDays: 3,
    crowdLevel: "High",
    costLevel: "$$",
    bestFor: ["History", "Photography", "Anthropology"],
    description:
      "Following Eid prayers, the Emir of Kano leads a mounted procession in full regalia through the city, while district heads bring their own troops of richly caparisoned horses to pay homage, building to the Jahi - riders galloping full-speed toward the Emir before reining in sharply in a salute of loyalty.",
    significance:
      "Rooted in centuries-old Hausa cavalry culture and re-anchored to the Islamic calendar after the 19th-century Fulani jihad that founded the Sokoto Caliphate, the Kano Durbar is the largest of Nigeria's several emirate durbars, and was inscribed on UNESCO's Representative List of Intangible Cultural Heritage in December 2024.",
    highlights: [
      "The Jahi - horsemen charging at full gallop and wheeling away in salute just before reaching the Emir",
      "The kakaki (long ceremonial trumpet) and algaita horns announcing the Emir's movements",
      "District heads' contingents converging on the city in strict order of precedence to pay homage",
    ],
    tips: [
      "Check current news before traveling - durbar processions have been restricted or cancelled on short notice amid an ongoing local succession dispute, separate from Nigeria's general security situation.",
      "Go with a reputable local guide or tour operator rather than independently, given both the logistics and the current elevated security advisories for the region.",
      "Dress modestly - Kano is a conservative, overwhelmingly Muslim city - and always ask permission before photographing individuals.",
    ],
    image: { url: "https://commons.wikimedia.org/wiki/Special:FilePath/Horsemen_during_the_September_2016_Durbar_in_Kano_-_1.jpg", credit: "Photo via Wikimedia Commons" },
    reviews: [
      { author: "Aliyu S.", rating: 5, year: 2019, comment: "The Jahi charge is heart-stopping even from a safe distance - dozens of horses at a dead sprint stopping just short of the Emir." },
      { author: "Rachel P.", rating: 4, year: 2019, comment: "Went with a local guide who got us a good vantage point near Kofar Kudu for the return salute - worth arranging ahead." },
      { author: "Ibrahim N.", rating: 5, year: 2018, comment: "The kakaki trumpets alone are worth the trip - a sound I'd never heard before, announcing the Emir's approach." },
      { author: "Grace O.", rating: 4, year: 2018, comment: "Check local news closer to your dates - durbar plans have changed or been scaled back on short notice in recent years." },
    ],
  },

  {
    "id": "gion-matsuri",
    "name": "Gion Matsuri",
    "shortName": "Gion Matsuri",
    "city": "Kyoto",
    "country": "Japan",
    "continent": "Asia",
    "category": "Shinto Festival",
    "categoryIcon": "🏮",
    "gradient": "from-amber-500 via-orange-600 to-rose-700",
    "dateLabel": "Jul 1 – Jul 31, 2027 (Yamaboko Junko processions Jul 17 & 24)",
    "months": [7],
    "durationDays": 31,
    "crowdLevel": "Extreme",
    "costLevel": "$$",
    "bestFor": ["Traditional culture", "Parades", "Photography", "History"],
    "description": "A month-long Shinto festival culminating in two grand processions of towering, hand-built wooden floats (yamaboko) through downtown Kyoto, each hung with tapestries, lanterns, and hand-carved ornaments. In the evenings before each parade, the Yoiyama street parties close central streets to traffic and fill them with food stalls, lantern-lit floats, and the drone of gion-bayashi flute-and-drum music.",
    "significance": "Dating back to 869 CE, the festival began as a purification ritual to appease the god of plagues during an epidemic, with 66 ceremonial halberds representing Japan's provinces paraded to Yasaka Shrine. The float-building tradition - floats are assembled without nails using centuries-old joinery and rope techniques - is recognized as a UNESCO Intangible Cultural Heritage practice and is maintained today by neighborhood associations that treat their float as a civic duty passed down through generations.",
    "highlights": [
      "Yamaboko Junko - two processions of soaring, tapestry-draped floats on Jul 17 and Jul 24",
      "Yoiyama evenings - car-free streets packed with food stalls and illuminated floats",
      "Float assembly viewing - watching crews build multi-ton floats without a single nail"
    ],
    "tips": [
      "Arrive at the Yoiyama evenings (Jul 14–16 and 21–23) early - the best food stalls and float viewing spots fill up by early evening.",
      "Book Kyoto accommodation months ahead; July is peak season and prices climb sharply festival week.",
      "Wear a yukata if you like, but bring comfortable shoes - you'll be standing and walking for hours in summer heat and humidity."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Kyoto_Gion_Matsuri_J09_060.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Haruto S.", "rating": 5, "year": 2025, "comment": "The Yoiyama nights are actually more fun than the parade itself - food stalls, lanterns, and the whole neighborhood out celebrating." },
      { "author": "Claire B.", "rating": 5, "year": 2024, "comment": "Watching the float crews assemble a multi-ton structure with just rope and wood joints was mesmerizing. Go a few days before the parade to see it." },
      { "author": "Minji P.", "rating": 4, "year": 2024, "comment": "Extremely hot and humid in July - bring water and a hand fan, everyone else has one for a reason." },
      { "author": "Owen T.", "rating": 4, "year": 2023, "comment": "The Jul 24 parade is smaller and much less crowded than the 17th, and still spectacular if you want to avoid the worst crowds." }
    ]
  },
  {
    "id": "nebuta-matsuri",
    "name": "Nebuta Matsuri",
    "shortName": "Nebuta Matsuri",
    "city": "Aomori",
    "country": "Japan",
    "continent": "Asia",
    "category": "Lantern Festival",
    "categoryIcon": "🏯",
    "gradient": "from-rose-600 via-red-600 to-amber-500",
    "dateLabel": "Aug 2 – Aug 7, 2026",
    "months": [8],
    "durationDays": 6,
    "crowdLevel": "Extreme",
    "costLevel": "$$",
    "bestFor": ["Nighttime spectacle", "Parades", "Music & dance", "Photography"],
    "description": "Giant illuminated floats depicting fierce warriors, gods, and kabuki figures - some over 9 meters wide, built from wire frames and hand-painted washi paper lit from within - are hauled through Aomori's streets each night while thousands of haneto dancers in bell-covered costumes leap and chant alongside them. The final day sees a daytime procession followed by floats paraded on boats in the harbor and a large fireworks display.",
    "significance": "The festival's origins are debated, tracing either to a Tanabata-linked custom of floating lanterns to carry away sleepiness and impurity before the harvest, or to torches once used to lure enemies in local legend. The float-building craft is a highly specialized, celebrated art form in Aomori, with top nebuta masters gaining local celebrity status, and the festival remains one of Japan's three great Tohoku summer festivals.",
    "highlights": [
      "Illuminated warrior floats - massive paper lanterns glowing from within as they roll through the streets",
      "Haneto dancers - anyone can join in rented bell-costumes and dance alongside the floats",
      "Final day harbor parade and fireworks - floats afloat on boats followed by a fireworks finale"
    ],
    "tips": [
      "Rent a haneto dancer costume in town if you want to join the parade - it's open to visitors, not just locals.",
      "Reserve paid roadside seating in advance for the best unobstructed views; free viewing areas fill up hours before the parade starts.",
      "Aomori's hotels book out fast for festival week - pair this trip with nearby Hirosaki or Morioka if you book late."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Aomori,_Nebuta-matsuri_12.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Kenji M.", "rating": 5, "year": 2025, "comment": "Renting a haneto costume and dancing in the parade itself was the highlight of my whole Japan trip." },
      { "author": "Priya N.", "rating": 5, "year": 2024, "comment": "The floats are so much bigger and more detailed in person than in photos - the warrior faces are incredible up close." },
      { "author": "Dan F.", "rating": 4, "year": 2024, "comment": "Book seats ahead of time. We stood for two hours and still had a partial view over the crowd." },
      { "author": "Aya K.", "rating": 4, "year": 2023, "comment": "Go on the last day if you can - the daytime parade plus fireworks over the harbor is a great combo." }
    ]
  },
  {
    "id": "sapporo-snow-festival",
    "name": "Sapporo Snow Festival",
    "shortName": "Snow Festival",
    "city": "Sapporo",
    "country": "Japan",
    "continent": "Asia",
    "category": "Winter Festival",
    "categoryIcon": "❄️",
    "gradient": "from-sky-500 via-cyan-600 to-blue-700",
    "dateLabel": "Feb 4 – Feb 11, 2027",
    "months": [2],
    "durationDays": 8,
    "crowdLevel": "Extreme",
    "costLevel": "$$",
    "bestFor": ["Snow & ice art", "Photography", "Family-friendly", "Winter scenery"],
    "description": "Odori Park transforms into a 1.5-kilometer gallery of massive snow sculptures - some over 15 meters tall - ranging from replicas of famous landmarks to pop-culture characters, lit up after dark with colored projections. A second site, Susukino, specializes in intricately carved ice sculptures, while the Tsudome dome offers snow slides and hands-on activities for families.",
    "significance": "What began in 1950 as a small event where local students built six snow statues in Odori Park has grown into one of Japan's largest winter events, now involving the Japan Self-Defense Forces, who build some of the largest sculptures as a long-running tradition. It showcases Hokkaido's identity as a snow country and has become a major driver of winter tourism to northern Japan.",
    "highlights": [
      "Odori Park's giant snow sculptures - building-sized snow art illuminated nightly",
      "Susukino ice sculptures - delicate hand-carved ice art in the entertainment district",
      "Tsudome dome - snow slides and activities aimed at kids and families"
    ],
    "tips": [
      "Dress for serious cold - Sapporo in February often sees temperatures well below freezing, especially after dark.",
      "Visit Odori Park sculptures both during the day (for detail) and at night (for the illumination) if you have time.",
      "Book hotels early - this is peak winter season in Sapporo and rooms sell out months ahead."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Odori_Park_Sapporo.JPG", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Yuki H.", "rating": 5, "year": 2025, "comment": "The scale of the main Odori Park sculptures has to be seen in person - photos don't do the size justice." },
      { "author": "Marco V.", "rating": 5, "year": 2024, "comment": "Susukino's ice sculptures at night, lit up with colored lights, were even more impressive to me than the snow ones." },
      { "author": "Grace L.", "rating": 4, "year": 2024, "comment": "Bring proper winter boots - the paths get icy and crowded, and you'll be walking the length of the whole park." },
      { "author": "Tomás R.", "rating": 4, "year": 2023, "comment": "Combine it with a day trip to Otaru for canal views - easy add-on by train and much less crowded." }
    ]
  },
  {
    "id": "boryeong-mud-festival",
    "name": "Boryeong Mud Festival",
    "shortName": "Mud Festival",
    "city": "Boryeong",
    "country": "South Korea",
    "continent": "Asia",
    "category": "Beach Festival",
    "categoryIcon": "🟤",
    "gradient": "from-amber-600 via-orange-500 to-yellow-600",
    "dateLabel": "Jul 24 – Aug 9, 2026",
    "months": [7, 8],
    "durationDays": 17,
    "crowdLevel": "Extreme",
    "costLevel": "$",
    "bestFor": ["Nightlife", "Group travel", "Beach fun", "Foreigner-friendly"],
    "description": "Daecheon Beach becomes a giant open-air mud playground: mud pools, mud wrestling rings, mud slides, and a mud-slathered obstacle course draw crowds who spend the day getting completely covered in Boryeong's mineral-rich gray mud, then rinse off in the ocean. Nights bring beach concerts, fireworks, and DJ sets that run past midnight.",
    "significance": "Launched in 1998 by the local government as a marketing campaign for Boryeong's mud-based cosmetics industry, the festival has grown into Korea's most internationally attended event, with roughly a third of visitors coming from abroad. It's a rare Korean festival built explicitly around uninhibited, silly fun rather than tradition - a deliberate contrast to the country's more formal cultural events.",
    "highlights": [
      "Mud pools and wrestling rings - get covered head to toe in Boryeong's signature mud",
      "Mud slides and obstacle courses - giant inflatable slides ending in mud pits",
      "Beach concerts and fireworks - nightly DJ sets and live shows on Daecheon Beach"
    ],
    "tips": [
      "Wear clothes and shoes you don't mind ruining - mud stains and sandals get lost in the pools constantly.",
      "Take the KTX or an express bus from Seoul; Boryeong is about 2 hours away and buses/trains get packed on weekends.",
      "Bring a waterproof phone case or leave your phone at your accommodation - this event is genuinely messy."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Korea-Boryeong_Mud_Festival-18.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Jake W.", "rating": 5, "year": 2025, "comment": "Easily the most fun, least serious festival I've been to in Asia - just pure silliness with strangers in a mud pit." },
      { "author": "Soo-ah K.", "rating": 4, "year": 2024, "comment": "Go on a weekday if you can. Weekends get absolutely packed with both locals and tourists." },
      { "author": "Ben O.", "rating": 5, "year": 2024, "comment": "Great for groups - book a guesthouse near the beach so you can rinse off and change without a long walk." },
      { "author": "Camille D.", "rating": 4, "year": 2023, "comment": "Cheap fun compared to other Korea trips - entry to the mud zones was inexpensive, just budget for lodging near the beach." }
    ]
  },
  {
    "id": "buddhas-birthday-korea",
    "name": "Buddha's Birthday Lantern Festival (Yeondeunghoe)",
    "shortName": "Lotus Lantern Festival",
    "city": "Seoul",
    "country": "South Korea",
    "continent": "Asia",
    "category": "Buddhist Festival",
    "categoryIcon": "🪷",
    "gradient": "from-pink-400 via-rose-500 to-purple-600",
    "dateLabel": "May 13, 2027 (lantern parade typically the weekend before; lunar calendar, date shifts yearly)",
    "months": [5],
    "durationDays": 2,
    "crowdLevel": "High",
    "costLevel": "$",
    "bestFor": ["Sacred tradition", "Lantern parade", "Photography", "Family-friendly"],
    "description": "Thousands of hand-made lotus lanterns turn Seoul's Jongno district into a river of light as a parade of monks, temple groups, and ordinary citizens carries them roughly 3.5 kilometers from Dongdaemun to Jogyesa Temple. In the days around it, Jogyesa and temples across the country host lantern-making workshops, free vegetarian meals, and templestay programs open to visitors of any faith.",
    "significance": "Yeondeunghoe traces back over 1,200 years to the Silla-dynasty Palgwanhoe rite and is one of Korea's oldest continuously observed Buddhist traditions, marking the birth of Siddhartha Gautama. Recognized as UNESCO Intangible Cultural Heritage in 2020, it is treated as a living devotional practice - the lanterns symbolize dispelling ignorance and lighting the path to enlightenment, not simply festival decoration.",
    "highlights": [
      "Jongno lantern parade - thousands of illuminated lotus lanterns moving through central Seoul at night",
      "Jogyesa Temple grounds - elaborate lantern displays and street festival stalls",
      "Free lantern-making workshops and vegetarian temple food open to visitors"
    ],
    "tips": [
      "Check the exact parade date each year - it follows the lunar calendar and is usually held on the weekend before Buddha's Birthday itself.",
      "Dress and behave respectfully inside temple grounds - this is an active religious site, not just a photo backdrop.",
      "Arrive early to the parade route near Jogyesa; the closer streets fill in fast once the lanterns start moving."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/KOCIS_Korea_YeonDeungHoe_20130511_05_(8733836165).jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Eun-ji L.", "rating": 5, "year": 2025, "comment": "The parade at night is stunning - the whole street glows with lanterns and the chanting adds a really moving atmosphere." },
      { "author": "Felix G.", "rating": 5, "year": 2024, "comment": "Made a lantern myself at a Jogyesa workshop the day before - small thing but made the parade feel personal." },
      { "author": "Nari S.", "rating": 4, "year": 2024, "comment": "Very crowded near the temple itself, but the parade route further back was easier to watch comfortably." },
      { "author": "Ravi T.", "rating": 4, "year": 2023, "comment": "Worth remembering this is a religious event first - locals around us were genuinely devout, not just there for photos." }
    ]
  },
  {
    "id": "tet-vietnam",
    "name": "Tết (Vietnamese Lunar New Year)",
    "shortName": "Tết",
    "city": "Hanoi & Ho Chi Minh City",
    "country": "Vietnam",
    "continent": "Asia",
    "category": "New Year Festival",
    "categoryIcon": "🧧",
    "gradient": "from-red-600 via-rose-600 to-amber-500",
    "dateLabel": "Feb 6, 2027 (public holiday period Feb 3–11, 2027)",
    "months": [1, 2],
    "durationDays": 9,
    "crowdLevel": "Extreme",
    "costLevel": "$$",
    "bestFor": ["Cultural immersion", "Family traditions", "Food", "Fireworks"],
    "description": "Vietnam's most important holiday sees streets decked in red and gold, markets overflowing with kumquat trees and peach or apricot blossom branches, and families gathering for reunions, ancestral altar offerings, and lucky-money envelopes for children. Fireworks mark midnight on New Year's Eve, followed by days of visiting relatives, temple visits, and near-total shutdown of everyday businesses.",
    "significance": "Tết Nguyên Đán marks the lunar new year and blends Confucian ancestor veneration, Buddhist temple traditions, and folk beliefs about welcoming luck and prosperity for the year ahead. Many rituals - cleaning the house before Tết, avoiding certain actions or words on the first days, and honoring the Kitchen God who reports to heaven beforehand - reflect centuries-old beliefs that the new year's opening days set the tone for the rest of it.",
    "highlights": [
      "Flower markets - streets filled with kumquat trees and peach/apricot blossom branches before New Year's Eve",
      "Family reunion meals and ancestral altar offerings on New Year's Eve and Day",
      "Lì xì lucky money - red envelopes given to children and elders as blessings"
    ],
    "tips": [
      "Expect many restaurants, shops, and transport services to close for several days - book accommodation and transport around Tết with this in mind.",
      "Domestic flights and trains sell out weeks ahead as Vietnamese travel home for reunions - book well in advance if traveling during this window.",
      "If invited into a Vietnamese home, bring a small gift and avoid discussing bad luck, death, or conflict during the visit - first-day conversations are taken seriously as omens."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/C%C3%A0nh_hoa_mai_gi%E1%BA%A3_d%C3%B9ng_%C4%91%E1%BB%83_ch%E1%BA%BF_t%C3%A1c_c%C3%A2y_mai_tr%C6%B0ng_T%E1%BA%BFt.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Linh T.", "rating": 5, "year": 2025, "comment": "Being invited to a family's Tết meal was the most memorable travel experience I've had - so much warmth and ceremony around simple food." },
      { "author": "Marcus P.", "rating": 4, "year": 2024, "comment": "Half the city shuts down, which surprised us - plan for that instead of fighting it, and enjoy the quiet, decorated streets instead." },
      { "author": "Anh D.", "rating": 5, "year": 2024, "comment": "The flower markets a few days before New Year's Eve are gorgeous and a great, low-key way to feel the excitement building." },
      { "author": "Sofia R.", "rating": 4, "year": 2023, "comment": "Book trains way ahead - we didn't and ended up paying a lot more for a flight instead to get between cities." }
    ]
  },
  {
    "id": "nyepi-bali",
    "name": "Nyepi (Balinese Day of Silence)",
    "shortName": "Nyepi",
    "city": "Denpasar & island-wide",
    "country": "Indonesia",
    "continent": "Asia",
    "category": "Day of Silence",
    "categoryIcon": "🕯️",
    "gradient": "from-indigo-700 via-violet-800 to-slate-900",
    "dateLabel": "Mar 8, 2027 (Ogoh-ogoh parades the evening before, Mar 7)",
    "months": [3],
    "durationDays": 2,
    "crowdLevel": "Medium",
    "costLevel": "$$",
    "bestFor": ["Unique cultural experience", "Reflection", "Off-the-beaten-path", "Spectacle"],
    "description": "On the night before Nyepi, villages across Bali parade huge, grotesque papier-mâché demon effigies called ogoh-ogoh through the streets to noisy gamelan music, then burn or destroy them to drive out evil spirits. The next day, the entire island goes completely silent for 24 hours: no lights, no travel, no work, and even the airport shuts down, leaving streets empty and skies dark.",
    "significance": "Nyepi marks the Balinese Hindu Saka new year and is built around the principle of catur brata penyepian - four restrictions on fire/light, activity, travel, and entertainment - meant to convince evil spirits the island is uninhabited so they move on, while also giving people a day of self-reflection. It is one of the only festivals in the world observed through total, island-wide cessation of daily life rather than public celebration.",
    "highlights": [
      "Ogoh-ogoh parades - dramatic demon effigies paraded and burned the night before Nyepi",
      "The Day of Silence itself - an entire island with no traffic, lights, or noise for 24 hours",
      "Stargazing - with zero light pollution, Nyepi night offers some of the clearest skies in Bali"
    ],
    "tips": [
      "Foreign visitors must observe Nyepi too - hotels are allowed to keep guests fed but you cannot leave your accommodation or make noise outside.",
      "Book accommodation with a view or rooftop if you want to experience the total darkness and silence as a highlight, not an inconvenience.",
      "The airport closes entirely for the day - plan flights in/out of Bali around Nyepi with a buffer of at least a day."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Ogoh-Ogoh_2018.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Wayan S.", "rating": 5, "year": 2025, "comment": "The silence itself is the experience - no cars, no lights, just stars and the sound of the ocean. Unlike anything else I've done while traveling." },
      { "author": "Holly J.", "rating": 5, "year": 2024, "comment": "Watching the ogoh-ogoh parade the night before was incredible - the effigies are huge and genuinely creepy, then they set them alight." },
      { "author": "Adam K.", "rating": 4, "year": 2024, "comment": "Make sure you're not flying that day - we didn't realize the airport actually closes and had to shift our whole itinerary." },
      { "author": "Nia P.", "rating": 4, "year": 2023, "comment": "Stock up on snacks the day before since literally nothing is open and you can't leave your hotel or villa grounds." }
    ]
  },
  {
    "id": "toraja-funeral",
    "name": "Rambu Solo (Toraja Funeral Ceremony)",
    "shortName": "Toraja Funeral",
    "city": "Tana Toraja",
    "country": "Indonesia",
    "continent": "Asia",
    "category": "Sacred Funeral Rite",
    "categoryIcon": "🐃",
    "gradient": "from-slate-700 via-stone-700 to-amber-800",
    "dateLabel": "No fixed date - held year-round, most commonly clustered June–September after the rice harvest",
    "months": [6, 7, 8, 9],
    "durationDays": 5,
    "crowdLevel": "Low",
    "costLevel": "$$",
    "bestFor": ["Cultural immersion", "Off-the-beaten-path", "Anthropology", "Respectful observation"],
    "description": "Rambu Solo is an elaborate, days-long funeral ceremony in which the deceased - often kept embalmed at home for months or years until the family can afford the rite - is finally honored with buffalo and pig sacrifices, processions, ritual dance, and feasting before burial in a cliffside grave or hanging tomb. Effigies called tau-tau, carved to resemble the deceased, are placed at balconies overlooking the burial site to watch over descendants.",
    "significance": "Rooted in the indigenous Aluk To Dolo belief system (later blended with Christianity, which most Toraja now practice), the ceremony reflects a worldview in which death is a gradual transition rather than a single event, and the sacrifice of water buffalo is believed to provide the soul's vehicle to the afterlife. These are genuine, often costly family rites - not staged performances - and outside visitors typically attend only with a local guide's introduction and the family's welcome.",
    "highlights": [
      "Buffalo sacrifice ceremonies - a central, symbolically vital part of ensuring the soul's passage",
      "Cliffside and hanging graves - burial sites carved into rock faces, watched over by tau-tau effigies",
      "Processional dances and communal feasting spanning several days of ceremony"
    ],
    "tips": [
      "Go only with a reputable local guide who has a genuine invitation or established relationship with a family - do not turn up uninvited to a private family ceremony.",
      "This is a real funeral, not a tourist show - dress modestly, ask before photographing sacrifices or grieving family members, and follow your guide's lead on where you may stand.",
      "Bring a small gift of cigarettes, betel nut, or sugar as is customary for guests attending, and expect to witness animal sacrifice, which can be intense for unprepared visitors."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Tau-Tau_Toraja.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Bram H.", "rating": 5, "year": 2025, "comment": "Deeply moving to witness, and our guide made sure we understood the etiquette beforehand so we never felt like we were intruding." },
      { "author": "Els V.", "rating": 4, "year": 2024, "comment": "The buffalo sacrifice is intense to watch - go in prepared for that, it's a real and important part of the family's grieving process." },
      { "author": "Yusuf A.", "rating": 5, "year": 2024, "comment": "Nothing like this exists anywhere else. The tau-tau effigies watching over the cliffside graves were unforgettable." },
      { "author": "Grace M.", "rating": 4, "year": 2023, "comment": "Book through a Toraja-based guide rather than a generic tour company - they have the actual relationships with families that make this respectful to attend." }
    ]
  },
  {
    "id": "sinulog",
    "name": "Sinulog Festival",
    "shortName": "Sinulog",
    "city": "Cebu City",
    "country": "Philippines",
    "continent": "Asia",
    "category": "Religious Street Festival",
    "categoryIcon": "🙏",
    "gradient": "from-red-600 via-amber-500 to-yellow-500",
    "dateLabel": "Jan 17, 2027 (third Sunday of January)",
    "months": [1],
    "durationDays": 9,
    "crowdLevel": "Extreme",
    "costLevel": "$",
    "bestFor": ["Parades", "Music & dance", "Religious devotion", "Street food"],
    "description": "Cebu's biggest festival centers on a massive street parade of contingents in vivid tribal and Spanish-colonial-inspired costumes performing the sinulog - a two-steps-forward, one-step-back dance - to pounding drums, accompanied by floats honoring the Santo Niño (Christ Child). The Grand Parade on the final Sunday draws enormous crowds along the route, with street parties and fireworks continuing well into the night.",
    "significance": "The festival honors the Santo Niño de Cebu, a statue gifted by Ferdinand Magellan in 1521 that is credited in local devotion with surviving fires and disasters over the centuries, making it the oldest religious relic in the Philippines. Sinulog blends pre-Hispanic ritual dance with Catholic devotion introduced during Spanish colonization, and is preceded by a solemn nine-day novena and a fluvial (river/sea) procession carrying the icon before the exuberant Grand Parade.",
    "highlights": [
      "Grand Parade - thousands of dancers in elaborate costume performing the sinulog dance through Cebu's streets",
      "Fluvial procession - the Santo Niño icon carried by boat along the Cebu coastline",
      "Street parties and fireworks across downtown Cebu on parade night"
    ],
    "tips": [
      "Book Cebu hotels many months ahead - this is one of the most-attended festivals in the Philippines and rooms/flights sell out early.",
      "Wear light, comfortable clothing and expect extreme heat and crowd density along the parade route.",
      "Keep valuables minimal and secure - the crowds are dense and pickpocketing is a known risk during the Grand Parade."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Viva_for_Ni%C3%B1o.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Mikaela R.", "rating": 5, "year": 2025, "comment": "The energy of the Grand Parade is unreal - drums, costumes, and the whole city dancing in the streets together." },
      { "author": "Josh T.", "rating": 4, "year": 2024, "comment": "Get to your viewing spot early on parade day; by mid-morning the sidewalks are already packed shoulder to shoulder." },
      { "author": "Ana C.", "rating": 5, "year": 2024, "comment": "Loved seeing the religious side too - the novena masses and fluvial procession before the parade gave real context to the celebration." },
      { "author": "Liam K.", "rating": 4, "year": 2023, "comment": "Incredibly hot and crowded but worth it - bring sun protection and drink lots of water throughout the day." }
    ]
  },
  {
    "id": "ati-atihan",
    "name": "Ati-Atihan Festival",
    "shortName": "Ati-Atihan",
    "city": "Kalibo",
    "country": "Philippines",
    "continent": "Asia",
    "category": "Religious Street Festival",
    "categoryIcon": "🥁",
    "gradient": "from-orange-600 via-red-600 to-rose-700",
    "dateLabel": "Jan 17, 2027 (third Sunday of January; festivities run the preceding week)",
    "months": [1],
    "durationDays": 9,
    "crowdLevel": "Extreme",
    "costLevel": "$",
    "bestFor": ["Parades", "Music & dance", "Street festival", "Religious devotion"],
    "description": "Known as the \"Mother of All Philippine Festivals,\" Ati-Atihan fills Kalibo's streets with tribal drumming, chanting of \"Hala Bira!\", and revelers with faces and bodies painted black in tribute to the indigenous Ati people, dancing in wild, unchoreographed street processions for days leading up to the final Sunday. Unlike more rehearsed parades, much of Ati-Atihan is participatory - visitors are welcome to join the drumming and dancing crowds directly.",
    "significance": "The festival's roots are said to combine a 13th-century peace pact and gift exchange between Bornean settlers (Malay datus) and the indigenous Ati people, later fused with Catholic devotion to the Santo Niño after Spanish colonization. Blackened faces are traditionally meant to honor and imitate the dark-skinned Ati, and the loud, chaotic, everyone-joins-in atmosphere reflects its folk roots more than the more structured Sinulog in nearby Cebu.",
    "highlights": [
      "Street tribal dancing - anyone can join drum-led processions through Kalibo",
      "Blackened-face tribal costume tradition honoring the indigenous Ati people",
      "Nightly street parties building to the final Sunday's biggest procession"
    ],
    "tips": [
      "Kalibo is smaller and less set up for mass tourism than Cebu - book accommodation early since options are limited relative to demand.",
      "Expect to get pulled into the dancing and possibly painted - wear clothes you don't mind getting messy.",
      "Bring cash in small bills; many street vendors and informal stalls won't take cards."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/A_Woman_At_The_Kalibo_Ati-Atihan_Festival,_Philippines.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Carlo D.", "rating": 5, "year": 2025, "comment": "So much more participatory than I expected - within ten minutes we were painted and dancing alongside a drum group." },
      { "author": "Meg S.", "rating": 4, "year": 2024, "comment": "Rawer and less polished than Sinulog, which I actually preferred - feels like a genuine community party, not a staged show." },
      { "author": "Ronnie P.", "rating": 5, "year": 2024, "comment": "Kalibo gets extremely packed for such a small town during festival week - book your room months ahead." },
      { "author": "Isabelle F.", "rating": 4, "year": 2023, "comment": "Great energy but very loud and chaotic - not for anyone who dislikes big, dense crowds pressing in from all sides." }
    ]
  },
  {
    "id": "esala-perahera",
    "name": "Esala Perahera",
    "shortName": "Esala Perahera",
    "city": "Kandy",
    "country": "Sri Lanka",
    "continent": "Asia",
    "category": "Buddhist Relic Procession",
    "categoryIcon": "🐘",
    "gradient": "from-amber-600 via-orange-700 to-red-800",
    "dateLabel": "Aug 18 – Aug 28, 2026 (culminates on the Nikini Poya full moon, Aug 27)",
    "months": [7, 8],
    "durationDays": 10,
    "crowdLevel": "Extreme",
    "costLevel": "$$$",
    "bestFor": ["Sacred procession", "Elephants", "Traditional dance", "Photography"],
    "description": "Over ten increasingly grand nights, dozens of caparisoned elephants - including a lead tusker bearing a gold casket said to hold a replica of the Buddha's tooth relic - parade through torch-lit Kandy streets alongside Kandyan drummers, fire-dancers, whip-crackers, and traditional dancers in elaborate dress. The processions grow larger each night, climaxing in the Randoli Perahera on the final evenings.",
    "significance": "Believed to merge an ancient agricultural rite invoking rain for the harvest with the centuries-old procession of the Buddha's tooth relic, enshrined at Kandy's Temple of the Tooth since the 16th century and considered Sri Lanka's most venerated Buddhist treasure. The perahera is both a display of royal-era pageantry and a living act of devotion, timed to conclude on the Nikini Poya full moon.",
    "highlights": [
      "Maha Randoli procession - the grandest, most elaborate finale parade",
      "Caparisoned elephants, including the tusker bearing the sacred relic casket",
      "Kandyan dancers, fire-whip crackers, and drummers performing along the route"
    ],
    "tips": [
      "This is a sacred Buddhist event, not just a spectacle - dress modestly and avoid disruptive behavior along the procession route.",
      "Book official council-sanctioned seating or arrive several hours early for a curbside spot on the final two or three nights; earlier nights are far less crowded.",
      "Watch for scalpers selling inflated tickets - book seating through the municipal council or a reputable operator instead."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Esala_Perahera_(Procession)_2006,_Kandy,_Sri_Lanka.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Nadeeka W.", "rating": 5, "year": 2025, "comment": "The final night's procession is overwhelming in the best way - elephants, fire, drums, and thousands of us packed onto the sidewalks." },
      { "author": "Tom H.", "rating": 4, "year": 2024, "comment": "Go to one of the earlier nights if crowds worry you - still beautiful and dramatically less packed than the finale." },
      { "author": "Fatima Z.", "rating": 5, "year": 2024, "comment": "Booked an official balcony seat through our hotel and it was worth every cent for the comfort alone." },
      { "author": "Chris L.", "rating": 4, "year": 2023, "comment": "Be careful with private ticket resellers - we were quoted wildly different prices for the same seats depending on who we asked." }
    ]
  },
  {
    "id": "bisket-jatra",
    "name": "Bisket Jatra",
    "shortName": "Bisket Jatra",
    "city": "Bhaktapur",
    "country": "Nepal",
    "continent": "Asia",
    "category": "New Year Festival",
    "categoryIcon": "🛞",
    "gradient": "from-red-600 via-orange-600 to-amber-500",
    "dateLabel": "Mid-April 2027 (exact dates set closer to the time; 2026 ran Apr 10–18)",
    "months": [4],
    "durationDays": 9,
    "crowdLevel": "High",
    "costLevel": "$",
    "bestFor": ["Traditional culture", "New Year celebration", "Photography", "Local ritual"],
    "description": "Bhaktapur's ancient Newar streets host a dramatic tug-of-war as two halves of the city pull a massive wooden chariot carrying the deity Bhairava back and forth, followed by the raising - and next-day toppling - of a towering wooden pole (lingo) in Taumadhi Square to mark the Nepali New Year. Masked dancers, deity processions, and communal celebration fill the medieval squares throughout the week.",
    "significance": "The festival's name derives from a legend of a princess whose bridegrooms all died on their wedding night from serpents, until a brave prince stayed awake and killed the serpents, breaking the curse - the celebration marks that triumph over death. Over centuries under the Malla dynasty it merged with Bhairava worship and chariot traditions, becoming Bhaktapur's most important New Year rite, tied to the solar Bikram Sambat calendar.",
    "highlights": [
      "Bhairava chariot tug-of-war between the two halves of Bhaktapur",
      "Raising and dramatic toppling of the towering lingo pole in Taumadhi Square",
      "Street processions of masked dancers and deity idols through the old city"
    ],
    "tips": [
      "Watch the pole-raising and chariot pull from elevated vantage points like temple steps - the ropes and pole can be dangerous if you're too close.",
      "Keep valuables secure in the dense crowds, which draw pickpockets.",
      "This involves live deity worship and, in some neighborhoods, animal sacrifice - be respectful and ask before photographing rituals up close."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Bhairab%27s_Chariot_with_Lingo(pole)_in_Biska_Jatra.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Sunita M.", "rating": 5, "year": 2025, "comment": "The chariot tug-of-war is chaotic and thrilling - you can feel the whole city's energy pouring into pulling that rope." },
      { "author": "Peter G.", "rating": 4, "year": 2024, "comment": "Watched the lingo pole toppling from a rooftop cafe overlooking Taumadhi Square - best decision, plenty of space and a clear view." },
      { "author": "Anjali R.", "rating": 5, "year": 2024, "comment": "Bhaktapur's old squares make the perfect backdrop - feels like stepping into a living medieval festival." },
      { "author": "Sam W.", "rating": 4, "year": 2023, "comment": "Crowds get tight near the chariot itself - hold onto your bag and stay near the edges if you're not comfortable being jostled." }
    ]
  },
  {
    "id": "paro-tsechu",
    "name": "Paro Tsechu",
    "shortName": "Paro Tsechu",
    "city": "Paro",
    "country": "Bhutan",
    "continent": "Asia",
    "category": "Masked Dance Festival",
    "categoryIcon": "🎭",
    "gradient": "from-amber-600 via-red-700 to-purple-800",
    "dateLabel": "Approx. Mar 18 – Mar 23, 2027 (Bhutanese lunar calendar, exact dates confirmed closer to the date)",
    "months": [3],
    "durationDays": 5,
    "crowdLevel": "High",
    "costLevel": "$$$$",
    "bestFor": ["Sacred tradition", "Masked dance", "Photography", "Bhutanese culture"],
    "description": "Monks and laymen perform elaborate cham masked dances in the courtyard of Paro Dzong, reenacting stories of Guru Rinpoche and Buddhist morality tales, with comic relief from mischievous Atsara clown characters weaving through the crowd. The festival closes at dawn on the final day with the brief unveiling of a massive appliquéd thangka (thongdrel) depicting Guru Rinpoche, said to cleanse the sins of anyone who sees it.",
    "significance": "Established in the 17th century to honor Guru Padmasambhava, the 8th-century master credited with bringing Buddhism to Bhutan, tsechus are held in every district on the 10th day of a lunar month. Paro's is among the largest and most attended, drawing Bhutanese families in their finest traditional gho and kira alongside international visitors, all part of a still-living, government-supported religious tradition rather than a staged show.",
    "highlights": [
      "Dawn unveiling of the giant Guru Rinpoche thongdrel, displayed for just a few hours",
      "Cham masked dances performed by monks in the Paro Dzong courtyard",
      "Bhutanese crowds in full traditional dress creating a vivid, authentic atmosphere"
    ],
    "tips": [
      "Arrive well before dawn for the thongdrel unveiling - it's shown only briefly and draws the festival's largest crowd.",
      "Dress modestly and follow your guide's instructions on where tourists may stand versus locals-only areas, since this is a sacred event.",
      "Bhutan requires travel through a licensed tour operator plus a Sustainable Development Fee - book at least 6–9 months ahead as dates and accommodation fill quickly."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/An_Atsara_(clown),_Paro_Tsechu.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Tashi D.", "rating": 5, "year": 2025, "comment": "Seeing the thongdrel unveiled at dawn, with the whole crowd hushed and reverent, was one of the most powerful moments of our trip." },
      { "author": "Rachel N.", "rating": 5, "year": 2024, "comment": "The masked dances are mesmerizing - ask your guide to explain the stories beforehand, it adds so much meaning." },
      { "author": "Karma T.", "rating": 4, "year": 2024, "comment": "Bhutan isn't cheap because of the mandatory fees, but the festival itself felt completely worth the cost and effort to get there." },
      { "author": "Oliver B.", "rating": 4, "year": 2023, "comment": "Book your tour operator early - good guides and hotel rooms near Paro get snapped up well before the festival dates." }
    ]
  },
  {
    "id": "losar-tibet",
    "name": "Losar (Tibetan New Year)",
    "shortName": "Losar",
    "city": "Lhasa",
    "country": "China (Tibet)",
    "continent": "Asia",
    "category": "New Year Festival",
    "categoryIcon": "🏔️",
    "gradient": "from-blue-700 via-indigo-700 to-purple-800",
    "dateLabel": "Feb 7, 2027 (start of the Year of the Fire Sheep; core celebrations run 3 days)",
    "months": [2, 3],
    "durationDays": 3,
    "crowdLevel": "High",
    "costLevel": "$$$",
    "bestFor": ["Sacred tradition", "Monastery rituals", "Family celebration", "Cultural immersion"],
    "description": "Lhasa fills with pilgrims circling the Jokhang Temple and Barkhor street on the kora, while monasteries hold cham masked dances and elaborate butter-sculpture (torma) displays. Families gather at home for special foods like guthuk noodle soup and khapse pastries, and the related Monlam Prayer Festival draws thousands of monks to the city's great monasteries over the following weeks.",
    "significance": "Losar predates Buddhism, rooted in ancient Bon-era winter rituals to appease spirits, later folded into Tibetan Buddhist practice as the most important holiday in Tibetan culture. It marks renewal and the driving out of the old year's misfortune while honoring both religious teachers and family ancestors, observed with equal weight in monasteries and private homes.",
    "highlights": [
      "Dawn rituals and mass monk gatherings around the Jokhang Temple and Barkhor circuit",
      "Cham masked dances and butter-sculpture displays at Lhasa's monasteries",
      "Family celebrations with traditional foods and home shrine offerings"
    ],
    "tips": [
      "Confirm current-year Tibet access rules well ahead of travel - the region has at times restricted foreign entry during Losar and the following Monlam period.",
      "Foreigners cannot travel independently in Tibet - a Tibet Travel Permit and licensed local guide are mandatory, arranged weeks in advance.",
      "Be especially respectful at monasteries: dress modestly, avoid photography in restricted areas, and walk clockwise around religious sites and stupas."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Getting_ready_for_Losar.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Tenzin O.", "rating": 5, "year": 2025, "comment": "Watching families make khapse pastries together and visiting the Jokhang at dawn gave us a real sense of what Losar means beyond the public rituals." },
      { "author": "Julia F.", "rating": 4, "year": 2024, "comment": "Getting the permit took longer than expected - start the process with your tour operator at least a month out." },
      { "author": "Pema K.", "rating": 5, "year": 2024, "comment": "The Barkhor circuit during Losar is unforgettable - thousands of pilgrims, prayer flags, and incense smoke everywhere." },
      { "author": "Daniel C.", "rating": 4, "year": 2023, "comment": "Double-check Tibet's entry rules for the specific dates you want - access has been unpredictable around this time of year in the past." }
    ]
  },
  {
    "id": "golden-eagle-festival",
    "name": "Golden Eagle Festival",
    "shortName": "Eagle Festival",
    "city": "Bayan-Ölgii",
    "country": "Mongolia",
    "continent": "Asia",
    "category": "Nomadic Heritage Festival",
    "categoryIcon": "🦅",
    "gradient": "from-amber-700 via-orange-800 to-slate-700",
    "dateLabel": "Oct 3 – Oct 4, 2026",
    "months": [10],
    "durationDays": 2,
    "crowdLevel": "Low",
    "costLevel": "$$$",
    "bestFor": ["Nomadic culture", "Horseback tradition", "Photography", "Off-the-beaten-path"],
    "description": "Kazakh eagle hunters (burkitshi) in traditional fox-fur hats and embroidered robes compete on horseback in the Altai Mountains, releasing their golden eagles from cliffs and hilltops to test speed, agility, and precision at hunting lures. The event also features horseback games, archery, and a judged contest for the best-dressed hunter and eagle.",
    "significance": "The modern festival was established in 2000 to help preserve the Kazakh tradition of eagle-hunting, a practice with roots going back roughly a thousand years in the region, and UNESCO recognized Kazakh eagle falconry as Intangible Cultural Heritage in 2010. It remains a genuine living tradition among western Mongolia's ethnic Kazakh community rather than a tourist reenactment, with over 300 practicing eagle hunters today.",
    "highlights": [
      "Eagle hunters releasing birds from cliffs to swoop down at lures, judged for speed and precision",
      "Parade and judging of hunters' traditional dress, saddlery, and eagles",
      "Traditional Kazakh horseback games and archery demonstrations"
    ],
    "tips": [
      "Ölgii is remote - flights from Ulaanbaatar are limited and weather-dependent, so book travel and lodging well in advance.",
      "October in the Altai Mountains is cold, often below freezing at night - pack serious cold-weather layers.",
      "Ask permission before photographing hunters and their eagles up close; this is a competition and cultural tradition for Kazakh families, not a photo prop."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Golden_Eagle_Festival_Mongolia_5.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Batyr N.", "rating": 5, "year": 2025, "comment": "Watching an eagle swoop down a mountainside straight to its hunter's arm was one of the most incredible things I've witnessed while traveling." },
      { "author": "Ingrid S.", "rating": 5, "year": 2024, "comment": "Small and remote compared to other festivals we've been to, which made it feel so much more genuine and personal." },
      { "author": "Marc D.", "rating": 4, "year": 2024, "comment": "Getting to Ölgii took real planning - flights are infrequent, so build in flexibility around weather delays." },
      { "author": "Aigerim B.", "rating": 4, "year": 2023, "comment": "Bring proper cold weather gear - we underestimated how cold the Altai Mountains get in October." }
    ]
  },
  {
    "id": "thingyan",
    "name": "Thingyan Water Festival",
    "shortName": "Thingyan",
    "city": "Mandalay & Yangon",
    "country": "Myanmar",
    "continent": "Asia",
    "category": "New Year Water Festival",
    "categoryIcon": "💦",
    "gradient": "from-sky-500 via-cyan-500 to-blue-600",
    "dateLabel": "Apr 13 – Apr 16, 2027",
    "months": [4],
    "durationDays": 4,
    "crowdLevel": "Extreme",
    "costLevel": "$",
    "bestFor": ["Water fights", "New Year celebration", "Street parties", "Group travel"],
    "description": "Myanmar's New Year erupts into a nationwide water fight: streets fill with makeshift stages, hoses, water guns, and buckets as people of all ages soak each other in a joyful, all-day free-for-all, especially along Yangon's and Mandalay's main avenues. Alongside the water play, many families visit monasteries, wash Buddha images, and perform acts of merit-making to start the year well.",
    "significance": "Thingyan marks the Burmese solar new year and is rooted in a Hindu-Buddhist legend involving the deva Thagyamin descending to earth, with the water-throwing symbolizing the washing away of the past year's misfortune and sin. Despite its uninhibited party atmosphere today, the festival retains a devotional core - many participants also observe monastic almsgiving and merit-making rituals during the same days.",
    "highlights": [
      "City-wide water fights - pop-up stages and hoses along main streets in Yangon and Mandalay",
      "Monastery visits and Buddha image washing as part of New Year merit-making",
      "Live music stages and DJ sets running alongside the daytime water battles"
    ],
    "tips": [
      "Expect to get completely soaked in public regardless of whether you participate - protect phones and electronics in waterproof bags.",
      "Wear clothes you don't mind getting drenched and avoid anything valuable or delicate while out on festival streets.",
      "Political and social conditions in Myanmar can affect travel safety and festival scale - check current travel advisories before planning a trip."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Thingyan_water_festival_2013_02.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Thura A.", "rating": 5, "year": 2025, "comment": "Total chaos in the best way - everyone in the street, from kids to grandparents, joining in the water fights together." },
      { "author": "Louise M.", "rating": 4, "year": 2024, "comment": "Loved it, but bring a dry bag for your phone - there is genuinely no staying dry once you're near a main street stage." },
      { "author": "Zaw H.", "rating": 5, "year": 2024, "comment": "Visiting the monastery in the morning before joining the water fights in the afternoon gave a nice balance of reflection and fun." },
      { "author": "Priya V.", "rating": 4, "year": 2023, "comment": "Check the current situation in the country before booking - access and safety conditions can change and affect how festivities look." }
    ]
  },
  {
    "id": "bon-om-touk",
    "name": "Bon Om Touk (Cambodian Water Festival)",
    "shortName": "Bon Om Touk",
    "city": "Phnom Penh",
    "country": "Cambodia",
    "continent": "Asia",
    "category": "Water Festival",
    "categoryIcon": "🚣",
    "gradient": "from-blue-600 via-teal-600 to-cyan-700",
    "dateLabel": "Nov 23 – Nov 25, 2026 (lunar full moon of the Kadeuk month)",
    "months": [11],
    "durationDays": 3,
    "crowdLevel": "Extreme",
    "costLevel": "$",
    "bestFor": ["Boat races", "Fireworks", "River spectacle", "Group travel"],
    "description": "Hundreds of thousands gather along the Tonle Sap and Mekong riverbanks in Phnom Penh to watch dozens of long, brightly painted dragon boats race, crewed by dozens of paddlers each, while illuminated barges and fireworks light up the river after dark. The festival marks the unique natural reversal of the Tonle Sap River's flow, celebrated with music, food stalls, and an enormous riverside crowd.",
    "significance": "Bon Om Touk celebrates the seasonal reversal of the Tonle Sap's current - a phenomenon central to Cambodia's fishing and rice-farming cycle - as well as the historic naval strength of the Khmer Empire, with the boat races echoing ancient naval traditions. Note that crowd safety is a serious concern here: a bridge stampede during the 2010 festival killed over 350 people, prompting ongoing crowd-management changes in later years.",
    "highlights": [
      "Dragon boat races on the Tonle Sap and Mekong rivers, crewed by dozens of paddlers per boat",
      "Illuminated float parade and fireworks over the river after dark",
      "Riverside food stalls, music, and an enormous three-day street party atmosphere"
    ],
    "tips": [
      "Crowd density has led to serious safety incidents in the past - stay alert to crowd flow, avoid bottlenecked bridges, and keep close to your group.",
      "Book Phnom Penh accommodation early; hotels near the riverfront fill up fast and prices rise for the festival period.",
      "Watch races from a riverside restaurant terrace or rooftop if you prefer to avoid the densest street-level crowds."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Cambodia_Water_Festival_1914.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Sophea K.", "rating": 5, "year": 2025, "comment": "The boat races are thrilling to watch from the riverbank - the whole city turns out and the energy is infectious." },
      { "author": "Nathan G.", "rating": 4, "year": 2024, "comment": "We watched from a rooftop bar overlooking the river, which felt like a smart way to enjoy the fireworks without the crush of the crowd." },
      { "author": "Dara P.", "rating": 4, "year": 2024, "comment": "Be mindful of crowd crush risk, especially on bridges and narrow riverside paths - stay aware of your surroundings." },
      { "author": "Elise T.", "rating": 5, "year": 2023, "comment": "Loved the illuminated boat parade at night - such a beautiful, unexpected sight on the river after the daytime races." }
    ]
  },
  {
    "id": "boun-that-luang",
    "name": "Boun That Luang",
    "shortName": "That Luang Festival",
    "city": "Vientiane",
    "country": "Laos",
    "continent": "Asia",
    "category": "Buddhist Festival",
    "categoryIcon": "🕉️",
    "gradient": "from-amber-500 via-yellow-600 to-orange-600",
    "dateLabel": "Around Nov 24, 2026 (full moon of the 12th lunar month)",
    "months": [11],
    "durationDays": 3,
    "crowdLevel": "High",
    "costLevel": "$",
    "bestFor": ["Sacred procession", "Candlelit ritual", "Alms-giving", "Cultural immersion"],
    "description": "Laos's largest religious gathering centers on the golden Pha That Luang stupa in Vientiane, where a candlelit \"wax castle\" procession circles the temple the night before the full moon, followed by a dawn mass alms-giving to monks from across the country. On the final full-moon night, thousands of pilgrims circle the illuminated stupa three times carrying candles, incense, and flowers, while a lively trade fair fills the surrounding grounds.",
    "significance": "Pha That Luang is Laos's most important religious monument and national symbol, believed to enshrine a Buddha relic and rebuilt in its current gilded form in 1566 by King Setthathirath after the Lan Xang capital moved to Vientiane. Boun That Luang is considered the pinnacle of the Lao Buddhist festival calendar, drawing pilgrims from across the country for what is fundamentally a devotional act rather than a public spectacle.",
    "highlights": [
      "Candlelit procession circling the golden stupa on the full-moon night",
      "Dawn mass alms-giving (tak bat) to hundreds of monks",
      "\"Wax castle\" candlelight procession starting the evening before at Wat Simeuang"
    ],
    "tips": [
      "This is Laos's most sacred Buddhist event - dress modestly with shoulders and knees covered, and avoid touching monks, especially for women.",
      "Arrive very early for the dawn alms-giving to get a good vantage point without disrupting the ceremony, and skip flash photography near worshippers.",
      "Book Vientiane accommodation well ahead - hotels fill up fast during festival week and traffic around the stupa gets heavy."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Pha_That_Luang.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Somchai V.", "rating": 5, "year": 2025, "comment": "Seeing thousands of pilgrims circle the stupa by candlelight on the final night was one of the most serene, moving things I've witnessed." },
      { "author": "Claire O.", "rating": 4, "year": 2024, "comment": "The dawn alms-giving was beautiful but very early - worth setting an alarm for, we almost missed the best part." },
      { "author": "Bounmy S.", "rating": 5, "year": 2024, "comment": "The trade fair around the stupa has great food and a real local, festive feel alongside the religious ceremonies." },
      { "author": "Henry L.", "rating": 4, "year": 2023, "comment": "Traffic gets heavy near the stupa during the festival - allow extra time to get there and back from your hotel." }
    ]
  },

  {
    "id": "waitangi-day",
    "name": "Waitangi Day",
    "shortName": "Waitangi Day",
    "city": "Waitangi",
    "country": "New Zealand",
    "continent": "Oceania",
    "category": "National Commemoration",
    "categoryIcon": "🤝",
    "gradient": "from-sky-600 via-blue-700 to-slate-800",
    "dateLabel": "Feb 6, 2027 (commemorations at the Treaty Grounds begin Feb 5)",
    "months": [2],
    "durationDays": 2,
    "crowdLevel": "Medium",
    "costLevel": "$",
    "bestFor": ["History & heritage", "Māori culture", "Family-friendly", "Free events"],
    "description": "New Zealand's national day at the place where it began: a dawn karakia (prayer) service at the Treaty Grounds, massive waka taua (war canoes) launched into the Bay of Islands, kapa haka performances, a naval 21-gun salute, and food stalls and concerts spread across the historic headland. Events run nationwide, but Waitangi itself is the emotional heart.",
    "significance": "Commemorates the signing of Te Tiriti o Waitangi (the Treaty of Waitangi) between Māori rangatira (chiefs) and the British Crown on February 6, 1840 - the nation's founding document. The day is both celebration and living debate: political leaders are formally welcomed (and sometimes robustly challenged) at Te Whare Rūnanga, and protest over treaty rights has long been part of its fabric, making it a uniquely honest national day.",
    "highlights": [
      "Dawn service at the Whare Rūnanga on the Treaty Grounds",
      "Ceremonial launch of giant waka taua, including Ngātokimatawhaorua",
      "Kapa haka, live music, and hāngī food stalls across the grounds"
    ],
    "tips": [
      "Stay in Paihia (a short walk or ferry from Waitangi) and book months ahead - the Bay of Islands is at peak summer capacity in February.",
      "Arrive before 5am if you want a spot at the dawn service; it's the most moving part of the day.",
      "Approach the day as a guest: observe pōwhiri protocol, follow marshals' guidance around the marae, and be aware that political protest is a legitimate, historic part of proceedings."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/New_Zealand_Navy_by_the_flag_post_-_Waitangi_Day.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Sarah K.", "rating": 5, "year": 2025, "comment": "The dawn service with hundreds of people in near-silence as the sun came up over the bay was unforgettable. Get there very early." },
      { "author": "James T.", "rating": 5, "year": 2024, "comment": "Watching 80 paddlers launch the big waka is worth the trip alone. Bring sunscreen - zero shade on the foreshore." },
      { "author": "Mereana H.", "rating": 4, "year": 2024, "comment": "Go through the Waitangi Treaty Grounds museum the day before so the ceremonies actually make sense. Adds so much." },
      { "author": "Lukas B.", "rating": 4, "year": 2023, "comment": "Paihia accommodation was booked solid; we stayed in Kerikeri and drove in early. Parking fills by 7am." }
    ]
  },
  {
    "id": "matariki",
    "name": "Matariki (Māori New Year)",
    "shortName": "Matariki",
    "city": "Nationwide",
    "country": "New Zealand",
    "continent": "Oceania",
    "category": "New Year Festival",
    "categoryIcon": "🌌",
    "gradient": "from-indigo-900 via-violet-700 to-sky-500",
    "dateLabel": "Jul 10, 2026 (public holiday; date shifts yearly with the maramataka - Jun 25 in 2027)",
    "months": [6, 7],
    "durationDays": 7,
    "crowdLevel": "Medium",
    "costLevel": "$",
    "bestFor": ["Māori culture", "Stargazing", "Winter travel", "Family-friendly"],
    "description": "Aotearoa's midwinter new year, marked by the pre-dawn rising of the Matariki star cluster (Pleiades). Expect hautapu dawn ceremonies on hilltops and marae, light and drone shows over harbours, storytelling, shared kai (food), and star-viewing events from Northland forests to Wellington's waterfront - a reflective festival of remembrance, gratitude, and fresh starts.",
    "significance": "In the Māori lunar calendar (maramataka), the heliacal rising of Matariki signals the new year - a time to honour those who died in the past year, celebrate the present, and plan for the season ahead. Revived nationally over the past two decades, it became an official public holiday in 2022, the first based on mātauranga Māori (Māori knowledge), with dates set years in advance by a panel of Māori astronomers.",
    "highlights": [
      "Hautapu dawn ceremonies where food is offered as the stars rise",
      "City light festivals and drone shows over Auckland and Wellington harbours",
      "Guided star-viewing and storytelling of the nine whetū (stars) of Matariki"
    ],
    "tips": [
      "Check each city's programme - celebrations run for days to weeks around the holiday, and the biggest public events book or fill fast.",
      "It's midwinter in NZ: dress warmly for pre-dawn ceremonies and pack rain layers.",
      "Treat dawn ceremonies as ceremonies, not shows - follow the lead of mana whenua hosts on where to stand, when to be silent, and whether photography is welcome."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Finale_of_Matariki_fireworks_over_the_Wellington_Harbour_from_Brooklyn_Hill.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Emma R.", "rating": 5, "year": 2025, "comment": "The hautapu ceremony before sunrise, with steam rising as the stars faded, moved me to tears. A completely different kind of new year." },
      { "author": "Daniel P.", "rating": 4, "year": 2024, "comment": "Wellington's harbour show was superb but freezing - take a thermos and gloves. Kids loved the storytelling sessions." },
      { "author": "Aroha W.", "rating": 5, "year": 2024, "comment": "Loved that it's about remembrance and whānau rather than fireworks and countdowns. The community kai afterwards was the highlight." },
      { "author": "Chris M.", "rating": 4, "year": 2023, "comment": "Book a dark-sky tour outside the city if skies allow - actually seeing the cluster rise makes the whole festival click." }
    ]
  },
  {
    "id": "garma-festival",
    "name": "Garma Festival",
    "shortName": "Garma",
    "city": "Gulkula, Northeast Arnhem Land",
    "country": "Australia",
    "continent": "Oceania",
    "category": "Indigenous Gathering",
    "categoryIcon": "🪘",
    "gradient": "from-yellow-600 via-orange-700 to-stone-900",
    "dateLabel": "Jul 31 – Aug 3, 2026 (held annually on the first weekend of August)",
    "months": [7, 8],
    "durationDays": 4,
    "crowdLevel": "Low",
    "costLevel": "$$$$",
    "bestFor": ["Indigenous culture", "Remote travel", "Ideas & dialogue", "Ceremony"],
    "description": "Australia's most significant Indigenous gathering, held on a stringybark escarpment at the sacred Gulkula site in remote northeast Arnhem Land. Each evening, Yolŋu clans perform bunggul (ceremonial dance) as the sun sets; days are filled with the Key Forum on Indigenous policy, yidaki (didgeridoo) masterclasses, weaving, art, and astronomy sessions - all at an intimate, alcohol-free bush camp of a few thousand invited guests.",
    "significance": "Hosted since 1999 by the Yothu Yindi Foundation on behalf of the Yolŋu people, Garma is an act of cultural generosity: an invitation onto Yolŋu country to share knowledge both ways. Gulkula is where the ancestor Ganbulabula brought the yidaki into being, and the festival doubles as the nation's premier forum on Indigenous affairs, where prime ministers have made landmark policy announcements. Attendance is deliberately capped; this is a privilege, not a spectator event.",
    "highlights": [
      "Nightly bunggul - clan dance ceremonies performed as the sun sets over the escarpment",
      "The Key Forum, where national Indigenous policy debates happen in the open air",
      "Hands-on culture: yidaki, weaving, spear-making, healing, and art with Yolŋu teachers"
    ],
    "tips": [
      "Passes are limited and sold by the Yothu Yindi Foundation, typically selling out months ahead - buy the moment they're released, and book flights to Nhulunbuy (Gove) at the same time.",
      "It's a camping festival: guests sleep in tents on-site, and the event is strictly alcohol-free. Pack for hot days, cool nights, and red dust.",
      "Photography is restricted around ceremony - always follow cultural protocols and staff guidance, and come ready to listen more than talk."
    ],
    "image": { "url": null, "credit": null },
    "reviews": [
      { "author": "Rachel D.", "rating": 5, "year": 2025, "comment": "The most profound event I've attended anywhere. Sitting in the dust watching bunggul at dusk while elders explained the stories - nothing else compares." },
      { "author": "Michael O.", "rating": 5, "year": 2024, "comment": "Tickets vanished within weeks and flights to Gove were eye-watering, but every cent was worth it. The Key Forum debates were electric." },
      { "author": "Priya S.", "rating": 4, "year": 2024, "comment": "Be honest with yourself about the camping - it's dusty, basic, and phones barely work. That's also exactly why it's magic." },
      { "author": "Tom G.", "rating": 4, "year": 2023, "comment": "Went as part of a work delegation and stayed the full four days. Do the yidaki and weaving workshops early; they fill up fast." }
    ]
  },
  {
    "id": "goroka-show",
    "name": "Goroka Show",
    "shortName": "Goroka Show",
    "city": "Goroka",
    "country": "Papua New Guinea",
    "continent": "Oceania",
    "category": "Sing-sing Gathering",
    "categoryIcon": "🪶",
    "gradient": "from-red-600 via-orange-500 to-yellow-400",
    "dateLabel": "Sep 18 – Sep 20, 2026 (Independence Day weekend; 70th edition)",
    "months": [9],
    "durationDays": 3,
    "crowdLevel": "High",
    "costLevel": "$$$$",
    "bestFor": ["Tribal culture", "Photography", "Adventure travel", "Music & dance"],
    "description": "The world's most famous sing-sing: around a hundred tribes from across Papua New Guinea's highlands and beyond converge on Goroka's showgrounds in full ceremonial dress - bird-of-paradise plumes, painted faces, shell wealth, and the ash-covered Asaro mudmen - drumming and dancing in massed groups for three days. The sensory overload of colour, kundu drums, and chanting is unlike anything else on earth.",
    "significance": "Founded in 1957 by Australian patrol officers as a way to bring historically isolated (and often warring) tribal groups together peacefully, the Goroka Show is PNG's oldest cultural festival, timed to Independence Day (September 16). For many groups it remains a vital reason to maintain their bilas (ceremonial dress), songs, and dances - a living exchange between hundreds of distinct language groups rather than a performance for tourists.",
    "highlights": [
      "Massed sing-sing groups - up to 100 tribes drumming and dancing simultaneously",
      "The Asaro mudmen, with their eerie clay masks and slow-motion menace",
      "Independence Day festivities layering national pride onto the cultural show"
    ],
    "tips": [
      "Book flights to Goroka and accommodation 6–12 months out - the town's few hotels sell out far in advance and many visitors come on package tours.",
      "Buy the foreign-visitor arena pass, which allows you onto the field among the performers; ask before close-up portraits, and expect requests for small payments.",
      "PNG travel requires care: arrange airport transfers ahead, avoid walking around after dark, and keep valuables out of sight in crowds."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Goroka_Show_-_Lastra.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Nina F.", "rating": 5, "year": 2025, "comment": "As a photographer this was the trip of a lifetime - an entire field of dancers in bird-of-paradise feathers. Bring twice the storage you think you need." },
      { "author": "Robert C.", "rating": 5, "year": 2024, "comment": "The mudmen emerging through the crowd genuinely gave me chills. Being allowed onto the arena floor among performers is a privilege; don't abuse it." },
      { "author": "Keiko T.", "rating": 4, "year": 2024, "comment": "We booked a package with flights from Port Moresby a year ahead and it was still tight. Do not attempt this trip last-minute." },
      { "author": "Andre V.", "rating": 4, "year": 2023, "comment": "Hot, dusty, loud, chaotic - and completely worth it. Hire a local guide; ours explained which group was which and made introductions." }
    ]
  },
  {
    "id": "mount-hagen-show",
    "name": "Mount Hagen Cultural Show",
    "shortName": "Mt Hagen Show",
    "city": "Mount Hagen",
    "country": "Papua New Guinea",
    "continent": "Oceania",
    "category": "Sing-sing Gathering",
    "categoryIcon": "🥁",
    "gradient": "from-amber-500 via-red-600 to-stone-900",
    "dateLabel": "Aug 14 – Aug 16, 2026 (held annually in mid-August at Queen's Park)",
    "months": [8],
    "durationDays": 3,
    "crowdLevel": "High",
    "costLevel": "$$$$",
    "bestFor": ["Tribal culture", "Photography", "Adventure travel", "Ceremony"],
    "description": "The Western Highlands' great sing-sing, where dozens of tribal groups from PNG's most densely populated highland valleys gather at Queen's Park in Mount Hagen. Huli wigmen in ochre and human-hair wigs, Melpa dancers in pearl-shell breastplates, and drum lines of a hundred performers compete for prestige in an arena of thundering kundu rhythm - slightly smaller and more intimate than Goroka, and beloved by photographers for exactly that reason.",
    "significance": "Established in the early 1960s on the same peace-building model as the Goroka Show, the Hagen Show gave highland clans a way to display wealth, artistry, and identity through bilas (ceremonial decoration) instead of warfare. In a country with over 800 languages, these gatherings are among the few occasions where so many distinct cultures perform side by side, and they play a real role in keeping ceremonial traditions alive between generations.",
    "highlights": [
      "Dozens of sing-sing groups in competition - feathers, shells, ochre, and drums",
      "Huli wigmen and Melpa dancers performing metres from spectators",
      "Early-morning preparations, where groups paint up and assemble their bilas"
    ],
    "tips": [
      "Mount Hagen has limited quality accommodation - book a year ahead or join an organized tour that bundles lodging, transfers, and show passes.",
      "Arrive at the grounds early to watch groups getting into costume; it's often more intimate than the arena itself. Always ask before photographing individuals.",
      "Security matters in Hagen: use vetted drivers, don't wander town at night, and carry minimal cash and gear beyond your camera."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Mount_Hagen_Cultural_Show,_Papua_New_Guinea,_2009.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Isabelle M.", "rating": 5, "year": 2025, "comment": "Smaller than Goroka but you get so much closer to the performers. Watching the Huli wigmen prepare at dawn was the best hour of the trip." },
      { "author": "Grant H.", "rating": 4, "year": 2024, "comment": "Our tour handled everything - honestly the way to do it here. The drumming when three groups converged shook the ground." },
      { "author": "Yuki O.", "rating": 5, "year": 2024, "comment": "Every group welcomed photos when asked politely, and several pulled us in to dance. Genuinely warm, despite Hagen's rough reputation." },
      { "author": "Paul N.", "rating": 4, "year": 2023, "comment": "Fly in from Port Moresby the day before at minimum; weather delays are common in the highlands and you don't want to miss day one." }
    ]
  },
  {
    "id": "fiji-hibiscus-festival",
    "name": "Fiji Hibiscus Festival",
    "shortName": "Hibiscus Festival",
    "city": "Suva",
    "country": "Fiji",
    "continent": "Oceania",
    "category": "Carnival",
    "categoryIcon": "🌺",
    "gradient": "from-pink-500 via-rose-600 to-red-700",
    "dateLabel": "Aug 29 – Sep 5, 2026 (70th edition, back at Albert Park)",
    "months": [8, 9],
    "durationDays": 8,
    "crowdLevel": "High",
    "costLevel": "$$",
    "bestFor": ["Family-friendly", "Local culture", "Street food", "Budget travel"],
    "description": "Fiji's biggest and oldest carnival takes over Suva's Albert Park for a week: a float parade through the capital, the famous Miss Hibiscus pageant, live music and dance from Fiji's iTaukei, Indo-Fijian, and Pacific communities, rides, sports, and row upon row of food stalls. It's a joyous, distinctly local affair - most visitors are Fijian families, not tourists.",
    "significance": "Running since 1956, the Hibiscus Festival is the South Pacific's longest-running carnival and a beloved institution of Fijian public life. Beyond the fun, it has always doubled as a charity fundraiser and civic showcase, and the Miss Hibiscus pageant is a genuine platform for young leaders. The 2026 edition marks the festival's 70th anniversary with a return to its historic Albert Park home.",
    "highlights": [
      "The float parade and crowning of Miss Hibiscus",
      "Nightly concerts mixing Fijian, Indo-Fijian, and Pacific island music",
      "A massive food-stall village - the best cheap eating week in Suva"
    ],
    "tips": [
      "Suva is on Viti Levu's wet southeast side - pack a rain layer even in the 'dry' season, and expect mud around the stalls after showers.",
      "Most events are free or very cheap; bring small cash for rides and food, and keep phones zipped away in the thickest evening crowds.",
      "Suva is a working capital, not a resort town - it pairs well with a few days at Pacific Harbour or the Coral Coast before or after."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Hibiscus_Festival_2013_(14029883717).jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Litia V.", "rating": 5, "year": 2025, "comment": "Grew up going every year and brought my Australian partner this time - he couldn't believe the food. Try everything from the Indo-Fijian stalls." },
      { "author": "Ben A.", "rating": 4, "year": 2024, "comment": "We were nearly the only tourists there, which was exactly the appeal. The pageant night had the whole park singing." },
      { "author": "Melissa J.", "rating": 4, "year": 2024, "comment": "Great with kids - rides, candy floss, dance groups. Evenings get very crowded, so go afternoons with little ones." },
      { "author": "Sanjay P.", "rating": 4, "year": 2023, "comment": "It rained twice and nobody cared. Bring a poncho, wear sandals you can rinse, and stay for the night concerts." }
    ]
  },
  {
    "id": "teuila-festival",
    "name": "Teuila Festival",
    "shortName": "Teuila",
    "city": "Apia",
    "country": "Samoa",
    "continent": "Oceania",
    "category": "Cultural Festival",
    "categoryIcon": "🌸",
    "gradient": "from-rose-500 via-fuchsia-600 to-purple-700",
    "dateLabel": "Week of Aug 31 – Sep 4, 2026 (held annually in early September)",
    "months": [8, 9],
    "durationDays": 7,
    "crowdLevel": "Medium",
    "costLevel": "$$",
    "bestFor": ["Polynesian culture", "Music & dance", "Family-friendly", "Food"],
    "description": "Samoa's biggest cultural celebration turns Apia's waterfront into a week-long stage: fautasi longboat races across the harbour, siva afi (fire-knife) dancing after dark, massed choirs, traditional tattooing demonstrations, umu feasts, craft markets, and the Miss Samoa pageant as the grand finale. Named for the teuila - the red ginger that is Samoa's national flower - it's the fa'a Samoa (Samoan way) on full, generous display.",
    "significance": "Established in 1991 to showcase Samoan culture and boost September visitation, Teuila has grown into the country's flagship festival and a genuine point of national pride rather than a tourist pageant - village groups, church choirs, and schools compete seriously all week. The Miss Samoa crown carries real cultural weight, and events like tatau (traditional tattoo) demonstrations connect the festival to some of Polynesia's deepest living traditions.",
    "highlights": [
      "Fautasi longboat races powered by 40+ rowers across Apia Harbour",
      "Siva afi fire-knife dancing and massed traditional dance nights",
      "The Miss Samoa pageant finale and week-long craft and food markets"
    ],
    "tips": [
      "Apia's hotels fill during festival week - book a couple of months ahead, and confirm exact dates with Samoa Tourism as the programme is announced each year.",
      "Most events are free and family-oriented; dress modestly (cover shoulders/knees at village and church-linked events) and note Sunday is widely observed as a rest day.",
      "Rent a car or use local buses to pair festival evenings with day trips - To Sua Ocean Trench and the south-coast beaches are under two hours from Apia."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Samoa_fire_dance_-_siva_afi.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Olivia N.", "rating": 5, "year": 2025, "comment": "The fire-knife finals on the waterfront were jaw-dropping, and everything was free. Samoan hospitality made the week." },
      { "author": "Sione F.", "rating": 5, "year": 2024, "comment": "Came home from Auckland for Teuila and brought palagi friends. The fautasi race at dawn is the thing locals actually argue about all year." },
      { "author": "Hannah G.", "rating": 4, "year": 2024, "comment": "Loved the tatau demonstrations - confronting and fascinating. Check the daily schedule at the tourism fale; times shift around a lot." },
      { "author": "Marco D.", "rating": 4, "year": 2023, "comment": "Base yourself near the waterfront so you can wander to events. Remember almost everything closes on Sunday - plan a beach day." }
    ]
  },
  {
    "id": "heilala-festival",
    "name": "Heilala Festival",
    "shortName": "Heilala",
    "city": "Nuku'alofa",
    "country": "Tonga",
    "continent": "Oceania",
    "category": "Royal Festival",
    "categoryIcon": "🌼",
    "gradient": "from-amber-400 via-orange-500 to-rose-600",
    "dateLabel": "Late Jun – early Jul 2027, around the King's official birthday (Jul 4); exact dates announced yearly",
    "months": [6, 7],
    "durationDays": 9,
    "crowdLevel": "Medium",
    "costLevel": "$$",
    "bestFor": ["Polynesian culture", "Royal pageantry", "Music & dance", "Off-the-beaten-path"],
    "description": "Tonga's national festival, timed to the King's official birthday, fills Nuku'alofa with a week-plus of celebration: a float parade down Taufa'ahau Road, block parties, brass bands and church choirs, massed lakalaka and ma'ulu'ulu dance performances, feasts, and the Miss Heilala pageant, in which contestants from Tonga and the diaspora compete in traditional arts. It's named for the heilala, Tonga's fragrant national flower.",
    "significance": "The Pacific's last remaining kingdom celebrates its monarchy and culture in one breath - Heilala grew from royal birthday celebrations into the country's premier cultural showcase. The lakalaka, Tonga's grand sung and danced speech performed by hundreds in unison, is inscribed on UNESCO's Intangible Cultural Heritage list, and festival performances are among the best chances to witness it. For the large Tongan diaspora, Heilala is a homecoming.",
    "highlights": [
      "Lakalaka and other UNESCO-recognized group dance performances",
      "The float parade, block party, and brass bands through Nuku'alofa",
      "The Miss Heilala pageant, judged on Tongan language, dance, and grace"
    ],
    "tips": [
      "Tonga has limited accommodation and flight capacity - book Nuku'alofa hotels and flights early, especially as diaspora families travel home for the festival.",
      "Dress modestly and note Tonga's strict Sunday observance: virtually everything closes, and swimming in public is frowned upon that day.",
      "Late June–July is also peak humpback whale season approaching - many visitors pair the festival with a whale-watching trip to Vava'u or 'Eua."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Traditional_dancing,_Tonga,_2011._Photo-_DFAT_(12780098804).jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Grace L.", "rating": 5, "year": 2025, "comment": "A lakalaka with what looked like an entire village performing in perfect unison - I understand the UNESCO listing now. Deeply moving." },
      { "author": "Sam U.", "rating": 4, "year": 2024, "comment": "Flew in from Sydney with my mum for Miss Heilala. It's really a festival for Tongans, which is exactly why it felt so genuine." },
      { "author": "Peter W.", "rating": 4, "year": 2024, "comment": "Nuku'alofa is small and walkable, so you stumble into events constantly. Confirm the schedule locally - printed programmes change." },
      { "author": "Elena S.", "rating": 4, "year": 2023, "comment": "We combined the festival with whale season and it made an incredible two-week trip. Book everything early; capacity is tiny." }
    ]
  },
  {
    "id": "vivid-sydney",
    "name": "Vivid Sydney",
    "shortName": "Vivid Sydney",
    "city": "Sydney",
    "country": "Australia",
    "continent": "Oceania",
    "category": "Light Festival",
    "categoryIcon": "💡",
    "gradient": "from-fuchsia-600 via-purple-700 to-cyan-500",
    "dateLabel": "May 28 – Jun 19, 2027",
    "months": [5, 6],
    "durationDays": 23,
    "crowdLevel": "Extreme",
    "costLevel": "$$$",
    "bestFor": ["Art & light", "Photography", "Nightlife", "City break"],
    "description": "For 23 winter nights, Sydney becomes the world's biggest canvas: the Opera House sails ripple with projected art, light installations line an 8km-plus walk from Circular Quay through The Rocks to Barangaroo and Darling Harbour, and drone shows bloom over the harbour. Alongside the free light walk run ticketed music gigs, talks from global creative minds, and food events across the city.",
    "significance": "Launched in 2009 as a smart-light showcase, Vivid has grown into the Southern Hemisphere's largest festival of light, music, and ideas, drawing millions of visitors and commissioning artists from around the world - with First Nations artists' projections on the Opera House among its most celebrated works. It deliberately fuses public art with a creative-industries forum, reshaping how cities think about winter tourism.",
    "highlights": [
      "Lighting of the Sails - large-scale projection art on the Sydney Opera House",
      "The free harbour-front Light Walk from Circular Quay to Darling Harbour",
      "Drone and laser shows over Sydney Harbour on select nights"
    ],
    "tips": [
      "Go on weeknights and start after 9pm if you can - Friday/Saturday evenings at Circular Quay reach crush-level crowds.",
      "The Light Walk is free, but book ticketed music events, dinner cruises, and popular restaurants well ahead.",
      "Use trains or ferries rather than driving; a ferry across the harbour after dark is itself one of the best views of the festival."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Vivid_Sydney_(5811164334).jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Jess H.", "rating": 5, "year": 2025, "comment": "The Opera House projections stopped me in my tracks every single night. Take the Manly ferry at dusk for the full skyline in lights." },
      { "author": "Arjun K.", "rating": 4, "year": 2024, "comment": "Incredible, but a Saturday at Circular Quay was shoulder-to-shoulder for two hours. Went back Tuesday at 9:30pm and had space to actually enjoy it." },
      { "author": "Sophie B.", "rating": 5, "year": 2024, "comment": "Did the light walk over three separate nights rather than cramming it into one - highly recommend. Barangaroo installations were underrated." },
      { "author": "Liam C.", "rating": 4, "year": 2023, "comment": "Bring a tripod-free low-light setup; tripods are a nightmare in the crowds. Winter evenings are colder than tourists expect - pack a proper jacket." }
    ]
  },
  {
    "id": "umhlanga-reed-dance",
    "name": "Umhlanga (Reed Dance)",
    "shortName": "Umhlanga",
    "city": "Ludzidzini",
    "country": "Eswatini",
    "continent": "Africa",
    "category": "Royal Ceremony",
    "categoryIcon": "👑",
    "gradient": "from-lime-500 via-emerald-600 to-teal-700",
    "dateLabel": "Late Aug – early Sep 2026 (exact dates announced by the royal household shortly beforehand)",
    "months": [8, 9],
    "durationDays": 8,
    "crowdLevel": "High",
    "costLevel": "$$",
    "bestFor": ["Living tradition", "Royal pageantry", "Photography (with care)", "Cultural immersion"],
    "description": "One of Africa's largest cultural gatherings: over an eight-day rite, tens of thousands of unmarried Swazi girls and young women cut reeds and carry them to the Queen Mother's royal residence at Ludzidzini, culminating in two days of massed singing and dancing in beaded skirts and bright sashes before the King and royal family. The scale - wave after wave of synchronized dancers filling the parade ground - is extraordinary; visitors may watch the main days from designated areas.",
    "significance": "Umhlanga is a centuries-rooted Swazi rite honouring the Indlovukazi (Queen Mother): the reeds delivered to her residence symbolically repair the royal homestead, and participation affirms chastity, solidarity among young women, and loyalty to the monarchy. It is a living royal ceremony, not a staged show - dates are set by traditional authorities according to ancestral astronomy, and its protocols are governed by the royal household. It remains central to Swazi national identity, though the monarchy around it draws political debate.",
    "highlights": [
      "The main dance days - tens of thousands of women singing and dancing in unison",
      "The reed-giving procession to the Queen Mother's residence",
      "Appearances by the King, Queen Mother, and royal princesses among the dancers"
    ],
    "tips": [
      "Dates are confirmed only weeks in advance - build flexibility into your itinerary and check with the Eswatini Tourism Authority; the final two days are the ones to attend.",
      "Attend respectfully: this is a sacred ceremony involving young women. Watch from designated spectator areas, follow marshals' instructions, and only photograph where clearly permitted.",
      "Stay in the Ezulwini Valley near Lobamba/Ludzidzini and arrive early on main days; combine with Mlilwane Wildlife Sanctuary, a short drive away."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Swaziland_-_umhlanga_or_reed_dance_(6404664597).jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Naledi M.", "rating": 5, "year": 2025, "comment": "The sound of forty thousand voices singing together is something I will never forget. Respect the rules and you'll be welcomed warmly." },
      { "author": "Erik J.", "rating": 4, "year": 2024, "comment": "We nearly missed it because dates were confirmed late - keep your Eswatini days flexible. The final day with the royal family present is the peak." },
      { "author": "Charlotte P.", "rating": 4, "year": 2024, "comment": "A local guide explained the symbolism of the reeds and the regiments of dancers, which transformed the experience. Go with someone who knows protocol." },
      { "author": "Kwame A.", "rating": 4, "year": 2023, "comment": "Arrive by mid-morning for parking and shade. It's a ceremony, not a festival - dress and behave accordingly and you'll have an amazing day." }
    ]
  },
  {
    "id": "famadihana",
    "name": "Famadihana (Turning of the Bones)",
    "shortName": "Famadihana",
    "city": "Central Highlands",
    "country": "Madagascar",
    "continent": "Africa",
    "category": "Ancestral Rite",
    "categoryIcon": "🕊️",
    "gradient": "from-slate-400 via-stone-600 to-amber-800",
    "dateLabel": "Family ceremonies held Jun – Sep (dry season); each family holds one every 5–7 years - attendance by invitation",
    "months": [6, 7, 8, 9],
    "durationDays": 2,
    "crowdLevel": "Low",
    "costLevel": "$$",
    "bestFor": ["Deep cultural immersion", "Responsible travel", "Ancestry & ritual", "Highlands scenery"],
    "description": "In Madagascar's central highlands during the dry season, Merina and Betsileo families periodically open the family tomb, lift out the remains of their ancestors, rewrap them in fresh silk lamba shrouds, and dance with them to live hiragasy brass music before returning them at sunset. Despite the sombre-sounding premise, the mood is festive - a joyful family reunion spanning the living and the dead, with feasting, music, and hundreds of relatives.",
    "significance": "Famadihana expresses the Malagasy belief that the razana (ancestors) remain active members of the family who bless the living; rewrapping them honours that bond and marks the ancestor's full passage into the spirit world. Each family holds the ceremony roughly every five to seven years, on a date set with an astrologer (mpanandro). It is a private family rite, not a public festival - outsiders attend only by genuine invitation, though such invitations are extended surprisingly often as guests bring honour to the family.",
    "highlights": [
      "Ancestors rewrapped in bright silk lamba amid singing and celebration",
      "Hiragasy brass bands and dancing as remains are carried around the tomb",
      "A communal feast for hundreds of relatives in a highland village setting"
    ],
    "tips": [
      "Never attempt to 'find' a Famadihana on your own - go only with a trusted local guide or host family who has secured a genuine invitation, typically around Antananarivo, Antsirabe, or Ambositra between June and September.",
      "Bring a respectful contribution (rum, money toward the feast, or a lamba is customary), dress modestly, and ask explicitly before photographing anything.",
      "Follow your hosts' lead throughout: join the dancing if invited, accept food graciously, and treat the remains and tomb with the same reverence the family shows."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Famadihana_reburial_razana_ancestor_Madagascar.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Claire D.", "rating": 5, "year": 2025, "comment": "Our guide's own family invited us and it remains the most profound travel experience of my life. Joyful, loud, and full of love - nothing morbid about it." },
      { "author": "Thomas E.", "rating": 5, "year": 2024, "comment": "We contributed to the feast and were treated like honoured guests. Go only if genuinely invited; this is their family's day, not an attraction." },
      { "author": "Amina R.", "rating": 4, "year": 2024, "comment": "The hiragasy music and dancing with the whole village was extraordinary. Learn a few Malagasy phrases - the effort was hugely appreciated." },
      { "author": "Jonas K.", "rating": 4, "year": 2023, "comment": "Logistics are unpredictable - we waited three days in Antsirabe before a ceremony happened. Build slack into your highlands itinerary." }
    ]
  },
  {
    "id": "gule-wamkulu",
    "name": "Gule Wamkulu (Nyau Masked Dance)",
    "shortName": "Gule Wamkulu",
    "city": "Central Region",
    "country": "Malawi",
    "continent": "Africa",
    "category": "Masked Ritual",
    "categoryIcon": "🎭",
    "gradient": "from-red-700 via-stone-800 to-yellow-600",
    "dateLabel": "No fixed dates - performed at ceremonies year-round, most often in the Jul – Aug post-harvest season",
    "months": [7, 8],
    "durationDays": 1,
    "crowdLevel": "Low",
    "costLevel": "$",
    "bestFor": ["Living tradition", "Village travel", "Mask art", "Cultural immersion"],
    "description": "In Chewa villages across central Malawi (and neighbouring Zambia and Mozambique), masked dancers of the secret Nyau brotherhood erupt into the village as ancestral spirits and wild beasts - whirling in raffia, feathers, and carved wooden masks, kicking up dust to frenetic drumming while villagers keep a wary, thrilled distance. Each character, from antelope spirits to satirical figures mocking modern vices, carries its own moral lesson.",
    "significance": "Gule Wamkulu ('the great dance') is the ritual expression of the Nyau, a secret society of initiated Chewa men, with roots reaching back to the great Chewa Empire of the 17th century. Dancers are understood to embody spirits of the dead and the animal world, mediating between the living and the ancestors at funerals, initiations, and installations of chiefs. It was proclaimed a UNESCO Masterpiece of the Oral and Intangible Heritage of Humanity in 2005 and remains a living, guarded tradition - not folklore staged for outsiders.",
    "highlights": [
      "Masked spirit characters - each with its own name, dance, and moral message",
      "Ferocious drumming and dust-raising performances in village arenas",
      "The carved masks themselves, a celebrated tradition of Chewa art"
    ],
    "tips": [
      "Arrange attendance through a community-run cultural centre or respected local guide (the Kungoni Centre at Mua Mission near Dedza is the classic gateway, with a superb museum on Chewa culture).",
      "Keep your distance from dancers - masked figures are treated as spirits, not performers, and may charge at spectators; never touch a mask or ask who is behind it.",
      "Ask permission before any photography, and expect some ceremonies (especially funerals) to be closed to outsiders entirely - accept refusals gracefully."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Gule_Wamkulu.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Fiona S.", "rating": 5, "year": 2025, "comment": "Saw a performance arranged through Mua Mission after touring their museum - the context made it ten times more powerful. The masks are genuinely unnerving up close." },
      { "author": "David M.", "rating": 4, "year": 2024, "comment": "A dancer charged the crowd and everyone scattered laughing and screaming. Respect the distance rules; this is not a photo-op show." },
      { "author": "Chikondi B.", "rating": 5, "year": 2024, "comment": "As a Malawian bringing foreign friends, Kungoni was the right way in. Each character was explained afterwards - satire, morality, and spirit world in one dance." },
      { "author": "Laura T.", "rating": 4, "year": 2023, "comment": "Timing is luck - our guide heard of a ceremony two villages over and asked on our behalf. Travel slowly in the central region and stay flexible." }
    ]
  },
  {
    "id": "sauti-za-busara",
    "name": "Sauti za Busara",
    "shortName": "Sauti za Busara",
    "city": "Stone Town, Zanzibar",
    "country": "Tanzania",
    "continent": "Africa",
    "category": "Music Festival",
    "categoryIcon": "🎶",
    "gradient": "from-cyan-500 via-teal-600 to-indigo-800",
    "dateLabel": "Mar 19 – 21, 2027 (moved from its usual mid-February slot to avoid Ramadan)",
    "months": [2, 3],
    "durationDays": 3,
    "crowdLevel": "Medium",
    "costLevel": "$$",
    "bestFor": ["African music", "Historic setting", "Nightlife", "Island escape"],
    "description": "Billed as 'African music under African skies', Sauti za Busara packs the stone amphitheatre of Stone Town's 17th-century Old Fort with three days and nights of live music - taarab orchestras, Afro-fusion, desert blues, bongo flava, and headliners from across the continent, all performed 100% live. The festival opens with a carnival street parade through Stone Town's alleys, and fringe shows spill into rooftops and squares across the UNESCO-listed old city.",
    "significance": "Founded in 2004, Sauti za Busara ('sounds of wisdom' in Swahili) has become one of Africa's most respected music festivals, deliberately platforming African and diaspora artists at a time when the continent's festivals often chased Western headliners. Held inside the Old Fort of the Stone Town World Heritage site - a crossroads of Swahili, Arab, Indian, and European culture - it doubles as a networking hub that has launched many East African careers.",
    "highlights": [
      "Live sets in the Old Fort amphitheatre beneath the open sky",
      "The opening street carnival winding through Stone Town's alleys",
      "Discovering taarab, Swahili jazz, and rising stars from across Africa"
    ],
    "tips": [
      "Book Stone Town accommodation early - small guesthouses within walking distance of the Old Fort sell out well before the festival.",
      "Buy tickets online in advance (multi-day passes are best value); note that locals pay subsidized rates, which keeps the crowd genuinely mixed.",
      "Zanzibar is a conservative Muslim island: dress modestly outside the festival grounds, and use licensed taxis late at night rather than walking dark alleys alone."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Zanzibar_concert_480_eng_11feb12.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Amani J.", "rating": 5, "year": 2025, "comment": "Dancing to a Sahrawi desert-blues band inside a 300-year-old fort with the ocean behind - no festival setting on earth beats this." },
      { "author": "Kate O.", "rating": 5, "year": 2024, "comment": "Went knowing none of the lineup and left with twenty new favourite artists. The all-live, no-playback rule really shows." },
      { "author": "Henrik L.", "rating": 4, "year": 2024, "comment": "Combine it with beach days in Paje or Nungwi. Inside Stone Town, book a room with AC - February is hot and humid." },
      { "author": "Zainab M.", "rating": 4, "year": 2023, "comment": "The street parade was my highlight, totally free and full of stilt walkers and drummers. Arrive a day early to catch it." }
    ]
  },
  {
    "id": "marrakech-popular-arts",
    "name": "Marrakech Popular Arts Festival",
    "shortName": "Popular Arts Festival",
    "city": "Marrakech",
    "country": "Morocco",
    "continent": "Africa",
    "category": "Folk Arts Festival",
    "categoryIcon": "🎪",
    "gradient": "from-orange-500 via-red-600 to-amber-400",
    "dateLabel": "Early Jul 2027 (dates announced yearly)",
    "months": [7],
    "durationDays": 5,
    "crowdLevel": "High",
    "costLevel": "$$",
    "bestFor": ["Folk music & dance", "Historic venues", "Street performance", "Photography"],
    "description": "For around five nights each July, hundreds of performers from every corner of Morocco converge on Marrakech: Ahwash dancers from the Atlas mountains, Gnaoua musicians, Aïssawa brotherhoods, Saharan troupes, storytellers, and acrobats perform in the dramatic ruins of El Badi Palace and around Jemaa el-Fnaa square, with equestrian tbourida 'fantasia' charges firing muskets in unison. The city's already-theatrical street life shifts into overdrive.",
    "significance": "Founded in 1959, the National Festival of Popular Arts is Morocco's oldest festival, created to safeguard and celebrate the kingdom's astonishing diversity of regional Amazigh (Berber), Arab, Saharan, and Gnaoua performance traditions. Its home turf, Jemaa el-Fnaa, was the inspiration for UNESCO's entire Intangible Cultural Heritage programme - proclaimed a Masterpiece of the Oral and Intangible Heritage of Humanity in 2001 - and the festival is that living heritage at maximum concentration.",
    "highlights": [
      "Folk troupes from every Moroccan region performing amid the ruins of El Badi Palace",
      "Tbourida (fantasia) - charging horsemen firing muskets in perfect synchrony",
      "Jemaa el-Fnaa at festival pitch: storytellers, Gnaoua trance rhythms, and acrobats"
    ],
    "tips": [
      "July in Marrakech regularly exceeds 40°C - sightsee early, siesta hard, and save the festival for the evenings, which is when everything happens anyway.",
      "Confirm exact dates and the venue programme close to the festival (they shift year to year); many performances are free or cheaply ticketed.",
      "Stay in a riad in the medina within walking distance of Jemaa el-Fnaa, keep small change for performers you photograph, and agree on taxi fares before getting in."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Marrakesh,_Djemaa_el_Fna_in_the_evening2_(js).jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Yasmine B.", "rating": 5, "year": 2025, "comment": "Ahwash dancers under floodlights in the El Badi ruins was pure cinema. Evenings only - the daytime heat in July is brutal." },
      { "author": "Oliver H.", "rating": 4, "year": 2024, "comment": "The fantasia horsemen firing in unison made the whole crowd jump and cheer. Get a spot early; it's the most popular event." },
      { "author": "Fatima Z.", "rating": 5, "year": 2024, "comment": "I grew up with these traditions and it still gave me goosebumps seeing troupes from twelve regions in one night. A real celebration of Moroccan diversity." },
      { "author": "Marc P.", "rating": 3, "year": 2023, "comment": "Wonderful performances but scheduling info was hard to pin down - ask your riad host to check the local press for each night's programme." }
    ]
  },

  {
    "id": "burning-man",
    "name": "Burning Man",
    "shortName": "Burning Man",
    "city": "Black Rock Desert, Nevada",
    "country": "USA",
    "continent": "North America",
    "category": "Art & Counterculture",
    "categoryIcon": "🔥",
    "gradient": "from-amber-400 via-orange-600 to-red-800",
    "dateLabel": "Aug 30 – Sep 7, 2026 (the Man burns Sat Sep 5; Temple burn Sun Sep 6)",
    "months": [8, 9],
    "durationDays": 9,
    "crowdLevel": "High",
    "costLevel": "$$$$",
    "bestFor": ["Art installations", "Community", "Off-grid adventure", "Self-expression"],
    "description": "For one week, 70,000+ people build Black Rock City - a temporary metropolis on a prehistoric lakebed - filled with monumental art installations, mutant vehicles, theme camps, and round-the-clock music. There are no vendors and nothing for sale except ice and coffee; everything runs on gifting, and the week culminates when the giant wooden Man goes up in flames.",
    "significance": "Begun in 1986 as a solstice bonfire on a San Francisco beach, Burning Man moved to the Nevada desert in 1990 and grew into a global counterculture institution built on Ten Principles including radical self-reliance, decommodification, and Leave No Trace. The quieter Temple burn on the final Sunday has become a moving collective memorial where participants leave tributes to lost loved ones.",
    "highlights": [
      "The Man burn - the climactic Saturday-night fire ritual with the whole city gathered",
      "Hundreds of large-scale art installations scattered across the open playa",
      "Theme camps and mutant vehicles offering everything from tea houses to roller discos"
    ],
    "tips": [
      "Tickets sell through registered lottery-style sales that open months in advance - register early and have a backup plan, because main-sale tickets vanish in minutes.",
      "Radical self-reliance is literal: bring ALL your water (1.5+ gallons/person/day), food, and shelter; there is no cell service you can count on and almost nothing for sale.",
      "Pack goggles and a dust mask - whiteout dust storms can hit at any time - and plan for scorching days and near-freezing nights."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Burning_Man_aerial.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Marcus T.", "rating": 5, "year": 2025, "comment": "The scale of the art is impossible to convey in photos. Rent a bike with fat tires - you'll ride 10+ miles a day across the playa." },
      { "author": "Elena V.", "rating": 4, "year": 2024, "comment": "Exodus took us 7 hours to get off-playa. Leave at an odd hour or stay for the Temple burn and leave Monday." },
      { "author": "Jake P.", "rating": 5, "year": 2024, "comment": "Went with an established theme camp as a first-timer and it made all the difference. Don't try to do your first burn totally solo." },
      { "author": "Priya S.", "rating": 3, "year": 2023, "comment": "Beautiful but brutal - we got two dust storms and 100°F heat. Test your shelter in wind before you go, seriously." }
    ]
  },
  {
    "id": "fiesta-san-antonio",
    "name": "Fiesta San Antonio",
    "shortName": "Fiesta SA",
    "city": "San Antonio, Texas",
    "country": "USA",
    "continent": "North America",
    "category": "Heritage Festival",
    "categoryIcon": "🎊",
    "gradient": "from-rose-500 via-orange-500 to-yellow-400",
    "dateLabel": "Mid–late April 2027 (11 days anchored to Apr 21 San Jacinto Day)",
    "months": [4],
    "durationDays": 11,
    "crowdLevel": "High",
    "costLevel": "$$",
    "bestFor": ["Family-friendly", "Food", "Parades", "Local culture"],
    "description": "San Antonio's 'party with a purpose' throws more than 100 events across 11 days: flower-covered floats in the Battle of Flowers Parade, illuminated floats gliding down the river in the Texas Cavaliers River Parade, and the four-night block party A Night In Old San Antonio (NIOSA) in historic La Villita. Locals trade colorful Fiesta medals, wear flower crowns, and crack confetti-filled cascarones (eggshells) over each other's heads.",
    "significance": "Fiesta began in 1891 when local women staged a Battle of Flowers parade before the Alamo to honor the heroes of the Alamo and the Battle of San Jacinto, which won Texas independence in 1836. It has grown into the city's defining civic celebration - a blend of Mexican, Texan, and military traditions whose events fund scholarships and nonprofits across the city.",
    "highlights": [
      "Battle of Flowers Parade - running since 1891 and drawing 350,000+ spectators",
      "Texas Cavaliers River Parade - floats that actually float along the San Antonio River Walk",
      "NIOSA - four riotous food-and-music nights in the lantern-strung lanes of La Villita"
    ],
    "tips": [
      "River Parade and parade grandstand seats sell out well ahead - buy through official channels in early spring or claim free curb spots hours early.",
      "Pace yourself at NIOSA: buy food/drink tickets in bulk on arrival and go early in the evening before the crowds peak.",
      "Buy a few Fiesta medals to trade - it's the local love language, and kids especially get a kick out of collecting them."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Scene_from_the_\"Battle_of_Flowers\"_parade,_part_of_the_monthlong_Fiesta_San_Antonio_celebration_in_Texas_(LOC)_(54562933551).jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Carmen G.", "rating": 5, "year": 2025, "comment": "NIOSA is the heart of it - get the anticuchos and don't wear anything you mind getting cascarón confetti in." },
      { "author": "Bill H.", "rating": 4, "year": 2024, "comment": "River Parade was magical but we waited too long for seats. Book the ticketed river-level spots in February." },
      { "author": "Renee D.", "rating": 5, "year": 2024, "comment": "Took the kids to the Battle of Flowers Parade and the King William Fair - genuinely family-friendly by day, big party by night." },
      { "author": "Óscar M.", "rating": 4, "year": 2023, "comment": "Downtown hotels jack up prices; we stayed near the Pearl and rideshared in. Worked great." }
    ]
  },
  {
    "id": "gathering-of-nations",
    "name": "Gathering of Nations Powwow",
    "shortName": "Gathering of Nations",
    "city": "Albuquerque, New Mexico",
    "country": "USA",
    "continent": "North America",
    "category": "Indigenous Powwow",
    "categoryIcon": "🪶",
    "gradient": "from-red-600 via-amber-500 to-teal-600",
    "dateLabel": "Final edition held Apr 24–25, 2026 ('The Last Dance' after 43 years) - check for successor events",
    "months": [4],
    "durationDays": 3,
    "crowdLevel": "High",
    "costLevel": "$$",
    "bestFor": ["Indigenous culture", "Music & dance", "Artisan markets", "Family-friendly"],
    "description": "North America's largest powwow filled Albuquerque's Expo New Mexico grounds with more than 3,000 dancers and singers from 700+ tribes and nations across the US and Canada. The Grand Entry - waves of dancers in full regalia entering the arena to massed drum groups - was one of the most powerful spectacles in Indian Country, alongside the Miss Indian World pageant, a horse-and-rider parade, and a vast Indian Traders Market.",
    "significance": "Founded in 1983, the Gathering of Nations grew into the premier intertribal powwow, a competitive and social gathering celebrating the diversity and continuity of Native American cultures. Organizers announced in 2025 that the 43rd edition in April 2026 would be the last, and 'The Last Dance' drew enormous crowds - its legacy continues through the many regional powwows it inspired, which welcome respectful visitors.",
    "highlights": [
      "Grand Entry - thousands of dancers in regalia entering to massed drums",
      "Miss Indian World - a cultural pageant honoring knowledge and tradition",
      "Indian Traders Market - hundreds of Native artisans, plus frybread and other foods"
    ],
    "tips": [
      "The Gathering of Nations ended with its 2026 edition - verify current status and look to major regional powwows (many welcome the public) before planning a trip around it.",
      "Powwow etiquette matters: stand during Grand Entry and honor songs, never touch a dancer's regalia, and always ask permission before photographing individuals.",
      "Regalia is not a 'costume' - use the right word, and listen to the emcee, who explains what visitors may and may not photograph or record."
    ],
    "image": { "url": null, "credit": null },
    "reviews": [
      { "author": "Dana W.", "rating": 5, "year": 2025, "comment": "The Grand Entry gave me chills - hundreds of dancers and the drum echoing through the arena. Arrive early, it fills fast." },
      { "author": "Robert B.", "rating": 5, "year": 2024, "comment": "As a Diné attendee, I appreciated how well the emcees guided non-Native visitors on etiquette. Bring cash for the Traders Market." },
      { "author": "Kelsey M.", "rating": 4, "year": 2024, "comment": "Seating in the arena gets tight during competition finals. The horse parade outside was an underrated highlight." },
      { "author": "Sam F.", "rating": 4, "year": 2023, "comment": "Frybread line was 40 minutes but worth it. Book Albuquerque hotels early - the whole city books out that weekend." }
    ]
  },
  {
    "id": "quebec-winter-carnival",
    "name": "Quebec Winter Carnival (Carnaval de Québec)",
    "shortName": "Carnaval de Québec",
    "city": "Quebec City",
    "country": "Canada",
    "continent": "North America",
    "category": "Winter Carnival",
    "categoryIcon": "❄️",
    "gradient": "from-sky-400 via-blue-600 to-indigo-800",
    "dateLabel": "Early–mid February 2027 (typically ~10 days spanning the first two February weekends)",
    "months": [1, 2],
    "durationDays": 10,
    "crowdLevel": "Medium",
    "costLevel": "$$",
    "bestFor": ["Family-friendly", "Winter sports", "Spectacle", "Food & drink"],
    "description": "The world's largest winter carnival turns snowbound Quebec City into a playground of ice sculptures, snow slides, night parades, and outdoor dance floors, all presided over by Bonhomme, the grinning snowman mascot with his red cap and arrow sash. Signature moments include Bonhomme's Ice Palace and the death-defying ice canoe race across the half-frozen St. Lawrence River.",
    "significance": "Quebec City held rowdy pre-Lenten winter fairs as far back as 1894; the modern Carnaval was established in 1955 to lift spirits and the economy through the coldest weeks of the year. It's now a cornerstone of French-Canadian identity - locals warm up with 'caribou' (a hot fortified wine drink) and celebrate joie de vivre at minus 20 degrees.",
    "highlights": [
      "Bonhomme's Ice Palace - a walk-through palace built of ice each year",
      "Ice canoe race - teams paddling and dragging canoes across the icy St. Lawrence",
      "Illuminated night parades with floats, brass bands, and street performers"
    ],
    "tips": [
      "Buy the Bonhomme 'effigy' (badge) in advance - it's your pass to most carnival sites and cheaper than daily entry.",
      "Dress like a local: layered wool, insulated boots, and hand warmers - most of the fun is outdoors in -15 to -25°C.",
      "Stay inside the Old City walls if you can; you can walk to nearly everything and thaw out between events."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Bonhomme_carnaval_-_2006-02.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Sophie L.", "rating": 5, "year": 2025, "comment": "The night parade in falling snow was pure magic. Get caribou in a plastic cane like everyone else - it keeps your hands warm too." },
      { "author": "Greg A.", "rating": 4, "year": 2024, "comment": "Kids loved the snow slides and Bonhomme. Cold is no joke though; we ducked into cafés on Rue Saint-Jean every hour." },
      { "author": "Marie-Claude B.", "rating": 5, "year": 2024, "comment": "The ice canoe race is the most Québécois thing imaginable. Watch from the Dufferin Terrace with hot chocolate." },
      { "author": "Ian K.", "rating": 4, "year": 2023, "comment": "Book an Old City hotel by November. The effigy badge paid for itself in one afternoon." }
    ]
  },
  {
    "id": "calgary-stampede",
    "name": "Calgary Stampede",
    "shortName": "Calgary Stampede",
    "city": "Calgary",
    "country": "Canada",
    "continent": "North America",
    "category": "Rodeo & Western Fair",
    "categoryIcon": "🤠",
    "gradient": "from-amber-500 via-orange-700 to-stone-800",
    "dateLabel": "Jul 9 – 18, 2027 (expected; runs 10 days each July)",
    "months": [7],
    "durationDays": 10,
    "crowdLevel": "High",
    "costLevel": "$$$",
    "bestFor": ["Rodeo & spectacle", "Family-friendly", "Live music", "Food"],
    "description": "Billed as 'The Greatest Outdoor Show on Earth,' the Stampede combines a world-championship rodeo, thundering chuckwagon races, a giant midway, concerts, and nightly grandstand shows with fireworks. The whole city goes western for ten days - office towers empty for free pancake breakfasts, and nearly everyone, visitor or banker, wears boots and a cowboy hat.",
    "significance": "Founded in 1912 by trick roper Guy Weadick as a celebration of the vanishing Old West, the Stampede grew into one of the world's richest rodeos and Calgary's defining civic event, drawing over a million visits a year. It maintains longstanding (and evolving) relationships with the Treaty 7 First Nations, whose Elbow River Camp tipi village has been part of the grounds since the first Stampede.",
    "highlights": [
      "Championship rodeo afternoons - bull riding, barrel racing, and saddle bronc",
      "Rangeland Derby chuckwagon races followed by the evening Grandstand Show",
      "Free community pancake breakfasts and the Elbow River Camp First Nations village"
    ],
    "tips": [
      "Rodeo and chuckwagon/Grandstand tickets include park admission and sell out for weekend dates - book well ahead.",
      "Hunt down free pancake breakfasts around the city (there are dozens daily) - it's a beloved local tradition and saves money.",
      "Hotel prices spike citywide; consider staying near a CTrain station outside downtown and riding in."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Calgary_Stampede_2008_(1)_(8157875324).jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Tyler J.", "rating": 5, "year": 2025, "comment": "Chuckwagon races under the lights were the surprise highlight. Spring for grandstand seats at least one night." },
      { "author": "Amanda C.", "rating": 4, "year": 2024, "comment": "Midway food is gloriously ridiculous - split everything. Weekdays are far less crowded than weekends." },
      { "author": "Navdeep S.", "rating": 4, "year": 2024, "comment": "Elbow River Camp was the most meaningful part for us - take time for the dance demonstrations and talk with the tipi holders." },
      { "author": "Chris O.", "rating": 4, "year": 2023, "comment": "Buy a white hat and commit to the bit. Downtown bars during Stampede are a festival of their own." }
    ]
  },
  {
    "id": "caribana-toronto",
    "name": "Caribana (Toronto Caribbean Carnival)",
    "shortName": "Caribana",
    "city": "Toronto",
    "country": "Canada",
    "continent": "North America",
    "category": "Caribbean Carnival",
    "categoryIcon": "🎭",
    "gradient": "from-fuchsia-500 via-purple-600 to-blue-600",
    "dateLabel": "July – early August 2026; Grand Parade Sat Aug 1, 2026 along Lakeshore Blvd",
    "months": [7, 8],
    "durationDays": 4,
    "crowdLevel": "High",
    "costLevel": "$$",
    "bestFor": ["Music & dance", "Costume & mas", "Food", "Group travel"],
    "description": "North America's largest Caribbean festival builds through July with fetes, steelpan competitions, and King & Queen costume shows, then explodes on the Civic Holiday weekend when the Grand Parade takes over Lakeshore Boulevard. Tens of thousands of masqueraders in feathered, jeweled costumes dance behind massive sound trucks playing soca, calypso, and dancehall, watched by close to a million spectators.",
    "significance": "Founded in 1967 by Toronto's Caribbean community as a centennial gift to Canada, Caribana is rooted in Trinidad-style carnival and deliberately culminates around August 1 - Emancipation Day, marking the abolition of slavery in the British Empire in 1834. It has become one of the most important celebrations of Caribbean diaspora culture in the world.",
    "highlights": [
      "The Grand Parade - thousands of masqueraders and music trucks at Exhibition Place",
      "King and Queen Showcase - enormous, engineered costumes competing under lights",
      "Pan Alive - Toronto's major steelpan orchestra competition"
    ],
    "tips": [
      "Want to 'play mas' in the parade? Register and buy a costume from a mas band in spring - popular sections sell out months out.",
      "Most of the parade route along Lakeshore is free to watch; paid tickets get you into the Exhibition Place viewing areas.",
      "Take the GO train or streetcar - driving and parking near Exhibition Place on parade day is hopeless."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Caribana_Toronto_2011_(2).jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Keisha B.", "rating": 5, "year": 2025, "comment": "Played mas for the first time - the energy on the road is indescribable. Comfortable shoes, sunscreen, and hydrate constantly." },
      { "author": "Andre F.", "rating": 4, "year": 2024, "comment": "The free fence-line viewing gets packed by 11am. Come early or buy the ticketed section if you want photos." },
      { "author": "Melissa T.", "rating": 5, "year": 2024, "comment": "Don't skip the smaller events - Pan Alive was world-class and half the crowd of the parade." },
      { "author": "Jerome W.", "rating": 4, "year": 2023, "comment": "Food stalls at Exhibition Place run long lines; eat jerk in Little Jamaica the day before instead." }
    ]
  },
  {
    "id": "guelaguetza",
    "name": "Guelaguetza",
    "shortName": "Guelaguetza",
    "city": "Oaxaca City",
    "country": "Mexico",
    "continent": "North America",
    "category": "Indigenous Cultural Festival",
    "categoryIcon": "🌺",
    "gradient": "from-rose-500 via-fuchsia-600 to-purple-700",
    "dateLabel": "Jul 20 & 27, 2026 - the two 'Lunes del Cerro' (last two Mondays of July)",
    "months": [7],
    "durationDays": 8,
    "crowdLevel": "High",
    "costLevel": "$$",
    "bestFor": ["Indigenous culture", "Music & dance", "Food", "Photography"],
    "description": "On two July Mondays, delegations from Oaxaca's eight regions - Zapotec, Mixtec, and many other communities - fill a hillside amphitheater on the Cerro del Fortín with traditional dances, live bands, and dazzling regional dress, tossing gifts of bread, hats, and mezcal into the crowd. The whole city celebrates for weeks around it with parades of giant puppets and dancers, mezcal and mole festivals, and street concerts.",
    "significance": "Guelaguetza is a Zapotec word for reciprocal giving - the web of mutual aid that binds Oaxacan communities. The modern festival dates to 1932 but layers onto far older Indigenous traditions of mid-July gatherings honoring the maize goddess Centéotl, later folded into Catholic feasts of the Virgin of Carmen. It remains a genuine expression of Indigenous identity, not just a show for visitors.",
    "highlights": [
      "Lunes del Cerro performances in the open-air Guelaguetza Auditorium",
      "Desfile de delegaciones - the delegations parading through the historic center",
      "The Diosa Centéotl pageant, judged on cultural knowledge rather than looks"
    ],
    "tips": [
      "Auditorium sections A/B are ticketed and sell out early; sections C/D are free but require lining up before dawn - bring sun protection either way.",
      "Book Oaxaca City accommodation 3–6 months ahead; July is peak season and prices climb steeply.",
      "Remember the festival's Indigenous meaning: applaud generously, ask before close-up photos of performers, and don't treat regalia as a photo prop."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/2018_Desfile_Guelaguetza_Oaxaca_Mexico_24.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Lucía H.", "rating": 5, "year": 2025, "comment": "We queued at 5am for the free section and it was absolutely worth it. Catching a loaf of bread thrown from the stage made my trip." },
      { "author": "Daniel P.", "rating": 5, "year": 2024, "comment": "The street parades the Saturday before the Lunes del Cerro were as good as the main show - and free." },
      { "author": "Ingrid S.", "rating": 4, "year": 2024, "comment": "July is also mole and mezcal festival season. Plan extra days; the food scene alone justifies the trip." },
      { "author": "Mateo R.", "rating": 4, "year": 2023, "comment": "Buy official tickets only - touts outside sell fakes. And bring a hat, the morning show is in full sun." }
    ]
  },
  {
    "id": "feria-san-marcos",
    "name": "Feria Nacional de San Marcos",
    "shortName": "Feria de San Marcos",
    "city": "Aguascalientes",
    "country": "Mexico",
    "continent": "North America",
    "category": "National Fair",
    "categoryIcon": "🎡",
    "gradient": "from-lime-400 via-emerald-600 to-teal-700",
    "dateLabel": "Mid-April – early May 2027 (~3 weeks around Apr 25, feast of St. Mark)",
    "months": [4, 5],
    "durationDays": 23,
    "crowdLevel": "High",
    "costLevel": "$$",
    "bestFor": ["Live music", "Food & drink", "Nightlife", "Local culture"],
    "description": "Mexico's biggest and oldest fair draws millions of visitors over three weeks: enormous palenque concerts with the country's top banda, ranchera, and pop acts, charrería (Mexican rodeo), bullfights, casinos, a huge midway, and endless food and mezcal stalls radiating from the leafy Jardín de San Marcos. By night the fairgrounds become one of the largest parties in Latin America.",
    "significance": "Founded in 1828 as a post-harvest trade fair, the Feria de San Marcos moved to spring around the feast of St. Mark and grew into the 'Feria de México,' a showcase of national culture that draws visitors from all over the country and abroad. Its palenque - a circular arena where audiences sit within meters of superstar performers - is legendary in Mexican music.",
    "highlights": [
      "Palenque concerts - top Mexican artists performing in an intimate arena",
      "Charrería and traditional events around the historic San Marcos neighborhood",
      "The nightly party along the fair's andadores (pedestrian corridors)"
    ],
    "tips": [
      "Palenque tickets for big-name artists sell out almost immediately - buy through official channels the day they're released.",
      "Weekends are shoulder-to-shoulder; visit Sunday–Thursday for a saner experience and cheaper hotels.",
      "Keep your phone and wallet in front pockets in the densest night crowds, and agree on a meeting point - cell networks get saturated."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Feria_Nacional_de_San_Marcos,_Aguascalientes,_México,_2023_4.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Fernanda O.", "rating": 5, "year": 2025, "comment": "Saw a legendary banda act in the palenque from the fourth row. Nothing in stadium shows compares to that intimacy." },
      { "author": "Ricardo Z.", "rating": 4, "year": 2024, "comment": "Go hungry - the food corridors are half the point. The chamorro and birria stands near the Jardín were incredible." },
      { "author": "Ana Belén C.", "rating": 4, "year": 2024, "comment": "Book hotels months out or stay in a nearby town and bus in. Prices in the city triple during feria." },
      { "author": "Jorge L.", "rating": 3, "year": 2023, "comment": "Saturday night was overwhelming - took an hour to move three blocks. Weeknights were far more enjoyable." }
    ]
  },
  {
    "id": "trinidad-carnival",
    "name": "Trinidad and Tobago Carnival",
    "shortName": "Trinidad Carnival",
    "city": "Port of Spain",
    "country": "Trinidad and Tobago",
    "continent": "North America",
    "category": "Carnival",
    "categoryIcon": "🎺",
    "gradient": "from-red-500 via-rose-600 to-purple-700",
    "dateLabel": "Feb 8 – 9, 2027 (Carnival Monday & Tuesday before Ash Wednesday; fete season builds from January)",
    "months": [1, 2],
    "durationDays": 5,
    "crowdLevel": "Extreme",
    "costLevel": "$$$",
    "bestFor": ["Music & dance", "Costume & mas", "Nightlife", "Spectacle"],
    "description": "The Caribbean's greatest carnival peaks over two official days: J'ouvert at 4am Monday, when revelers covered in mud, oil, and paint dance through the pre-dawn streets, then two days of 'playing mas' as costumed bands chip and wine through Port of Spain behind towering soca sound trucks. The weeks before are a marathon of all-inclusive fetes, the Panorama steelpan finals, and the calypso and soca monarch competitions.",
    "significance": "Trinidad Carnival fused French planters' masquerade balls with the Canboulay processions of emancipated Africans, who reclaimed the streets after slavery's abolition in 1834 - its stick-fighting, ole mas characters, and drumming were acts of resistance. It is the mother of Caribbean carnivals worldwide (from Notting Hill to Toronto) and the birthplace of both calypso and the steelpan, the only major acoustic instrument invented in the 20th century.",
    "highlights": [
      "J'ouvert - the raw, paint-and-mud street party that opens Carnival Monday at dawn",
      "Pretty mas on Carnival Tuesday - full costume bands crossing the Savannah stage",
      "Panorama finals - large steel orchestras of 100+ players battling at the Queen's Park Savannah"
    ],
    "tips": [
      "Register with a mas band and buy your costume by October–November; popular bands and sections sell out fast, and prices are steep (US$500–1,000+).",
      "Book flights and lodging 6+ months ahead - the island effectively sells out, and prices multiply for Carnival week.",
      "For J'ouvert wear clothes and shoes you'll throw away, carry nothing valuable, and stick with your group or a hosted band."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Orange_Carnival_Masqueraders_in_Trinidad.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Shanice R.", "rating": 5, "year": 2025, "comment": "J'ouvert changed my life - 5am, covered in paint, total strangers dancing like family. Do it with an organized band." },
      { "author": "David K.", "rating": 5, "year": 2024, "comment": "Panorama finals were the sleeper hit. A 120-person steel orchestra live is something you feel in your chest." },
      { "author": "Natalie J.", "rating": 4, "year": 2024, "comment": "Budget honestly: costume, fetes, and lodging added up fast. Worth every dollar, but it's not a cheap trip." },
      { "author": "Ravi M.", "rating": 4, "year": 2023, "comment": "Two days on the road is a physical event. Break in your boots, use the band's drinks trucks, and pace yourself Monday." }
    ]
  },
  {
    "id": "jamaica-carnival",
    "name": "Jamaica Carnival",
    "shortName": "Jamaica Carnival",
    "city": "Kingston",
    "country": "Jamaica",
    "continent": "North America",
    "category": "Carnival",
    "categoryIcon": "🎶",
    "gradient": "from-yellow-400 via-lime-600 to-emerald-800",
    "dateLabel": "Season Feb–Apr 2027; Road March expected Sun Apr 4, 2027 (the Sunday after Easter)",
    "months": [2, 3, 4],
    "durationDays": 7,
    "crowdLevel": "High",
    "costLevel": "$$$",
    "bestFor": ["Music & dance", "Nightlife", "Costume & mas", "Group travel"],
    "description": "Jamaica's carnival - often called Bacchanal - runs a months-long season of fetes and breakfast parties that crescendos in the week after Easter, ending with the Road March through New Kingston: costumed bands, towering sound trucks, and a soundtrack where soca collides with dancehall. It's younger and more compact than Trinidad's carnival, with an unmistakably Jamaican energy.",
    "significance": "Imported from the Eastern Caribbean by university students and formalized in Kingston in 1990 by musician Byron Lee, Jamaica Carnival grafted Trinidad-style mas onto the island's own dancehall and reggae culture. Uniquely scheduled after Lent rather than before it, it has grown into a major destination event drawing diaspora and international revelers every April.",
    "highlights": [
      "Road March through Kingston - costume bands like Xodus and Bacchanal on the road",
      "Beach J'ouvert and paint parties in the lead-up week",
      "A fete calendar blending soca headliners with dancehall sound-system culture"
    ],
    "tips": [
      "Buy your costume from one of the major bands (Xodus, Bacchanal Jamaica, GenXS) by January - frontline costumes sell out first.",
      "Carnival week fetes are ticketed and pricey; pick 3–4 rather than trying to do all of them, and book transport in advance.",
      "Kingston is a big city: use hotel-arranged taxis or ride apps at night and keep valuables minimal on the road."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Jamaica_Carnival_Masqueraders.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Alicia N.", "rating": 5, "year": 2025, "comment": "The moment the truck switched from soca to dancehall the whole road lost it. Only in Jamaica." },
      { "author": "Trevor S.", "rating": 4, "year": 2024, "comment": "Smaller than Trinidad but that's the charm - you can actually reach the stage at fetes. Book Kingston hotels early, they're limited." },
      { "author": "Monique D.", "rating": 5, "year": 2024, "comment": "Beach J'ouvert was the best party of my life. Bring a waterproof phone pouch, trust me." },
      { "author": "Kwame A.", "rating": 4, "year": 2023, "comment": "Do a day trip to Port Royal or the Blue Mountains to recover between fetes - Kingston has more to offer than the party." }
    ]
  },
  {
    "id": "santiago-cuba-carnival",
    "name": "Santiago de Cuba Carnival",
    "shortName": "Carnaval de Santiago",
    "city": "Santiago de Cuba",
    "country": "Cuba",
    "continent": "North America",
    "category": "Carnival",
    "categoryIcon": "💃",
    "gradient": "from-orange-400 via-red-500 to-rose-700",
    "dateLabel": "Late July 2026 (~Jul 18–27; climax around Jul 25, feast of Santiago Apóstol)",
    "months": [7],
    "durationDays": 7,
    "crowdLevel": "High",
    "costLevel": "$",
    "bestFor": ["Music & dance", "Local culture", "Nightlife", "Off-the-beaten-path"],
    "description": "Cuba's oldest and most famous carnival takes over the island's second city each July: neighborhood conga troupes (comparsas) parade with blazing trumpets, Chinese cornets, and battery after battery of drums, while floats, costumed dancers, and street stalls selling roast pork and cheap beer line the avenues. The rolling, hypnotic conga santiaguera rhythm pulls whole crowds dancing down the street behind it.",
    "significance": "Rooted in colonial-era 'mamarrachos' summer festivities around the feast of St. James (Santiago), the carnival became a space where enslaved and free Afro-Cubans paraded their cabildos, music, and religion - making it a crucible of Afro-Cuban culture and of Cuban music itself. Unusually, it falls in July rather than before Lent, and it shares the calendar with the city's revolutionary commemorations of July 26.",
    "highlights": [
      "Comparsas and conga troupes battling with drums and corneta china",
      "Nightly float parades and children's carnival along Avenida Jesús Menéndez",
      "The city-wide street party - Santiago is Cuba's musical capital at full volume"
    ],
    "tips": [
      "Bring cash (and patience): card payments are unreliable in Cuba, and shortages can affect food, water, and transport - stock up in advance.",
      "Stay in a casa particular near the center and confirm bookings directly; July is hot, loud, and lively all night.",
      "Watch the main parades from the ticketed grandstand seats - they're inexpensive and much easier than the packed curbside."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Stgo_de_Cuba_Carnaval_2009_IMG_0856.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Yosvani P.", "rating": 5, "year": 2025, "comment": "When the conga de Los Hoyos comes down the street, you don't watch it - you get swept into it. Unforgettable." },
      { "author": "Claire M.", "rating": 4, "year": 2024, "comment": "Grandstand tickets were cheap and gave us a great view of the floats. Bring small bills and your own water." },
      { "author": "Henrik J.", "rating": 4, "year": 2023, "comment": "Logistics are the hard part - power cuts and long lines. Our casa hosts were the key to everything." },
      { "author": "Rosa E.", "rating": 5, "year": 2023, "comment": "July heat is brutal but the music is the best I've heard anywhere in Cuba. Learn a few salsa steps before you go." }
    ]
  },
  {
    "id": "haiti-kanaval",
    "name": "Kanaval",
    "shortName": "Haiti Kanaval",
    "city": "Jacmel / Port-au-Prince",
    "country": "Haiti",
    "continent": "North America",
    "category": "Carnival",
    "categoryIcon": "🎨",
    "gradient": "from-teal-400 via-cyan-600 to-indigo-700",
    "dateLabel": "Feb 2027, culminating Feb 7–9 (Mardi Gras Feb 9) - dates and locations can shift with conditions",
    "months": [1, 2],
    "durationDays": 3,
    "crowdLevel": "High",
    "costLevel": "$$",
    "bestFor": ["Art & craft", "Music & dance", "Local culture", "Photography"],
    "description": "Haiti's Kanaval is two experiences: Jacmel's famed artisan carnival, where surreal hand-made papier-mâché masks - jungle animals, folklore spirits, biting political satire - parade through a faded-grand coastal town, and the national celebration, where massive floats and konpa and rara bands play to enormous crowds through the three 'jours gras' before Ash Wednesday.",
    "significance": "Kanaval has deep roots in Haiti's colonial and revolutionary history, blending French pre-Lenten masquerade with African and Vodou traditions; rara bands with bamboo trumpets carry the season onward through Lent. Jacmel's mask-making tradition is considered a national artistic treasure, and carnival songs have long been one of Haiti's sharpest vehicles for political commentary.",
    "highlights": [
      "Jacmel's papier-mâché masks - among the most extraordinary folk art in the Americas",
      "Rara and konpa bands driving the street processions",
      "Champ de Mars floats and music-stand spectacle during the three fat days"
    ],
    "tips": [
      "Check your government's travel advisory and current local conditions before planning - Haiti's security situation is serious, and in recent years carnival has been scaled back, relocated, or cancelled in parts of the country.",
      "If you go, arrange everything through trusted local contacts or established operators: airport pickup, vetted drivers, and accommodation in advance.",
      "Jacmel is the more manageable and art-focused experience; visit mask workshops in the days before the parade and buy directly from the artisans."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Haitian_Carnival_(Kanaval).jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Fabiola J.", "rating": 5, "year": 2024, "comment": "Jacmel's masks are unlike anything I've seen anywhere. Visiting the workshops on Rue du Commerce beforehand was the highlight." },
      { "author": "Peter G.", "rating": 4, "year": 2023, "comment": "Went with Haitian friends who handled all logistics - that's the only way I'd do it. The rara bands at dusk were spellbinding." },
      { "author": "Widlyne C.", "rating": 5, "year": 2023, "comment": "As a diaspora kid going back, nothing compares to kanaval songs sung by a whole street. Bring earplugs for the sound trucks." },
      { "author": "Marc-André L.", "rating": 3, "year": 2023, "comment": "Plans changed twice due to the security situation. Build flexibility into your trip and monitor advisories daily." }
    ]
  },
  {
    "id": "san-sebastian-street-festival",
    "name": "Fiestas de la Calle San Sebastián",
    "shortName": "La SanSe",
    "city": "San Juan",
    "country": "Puerto Rico",
    "continent": "North America",
    "category": "Street Festival",
    "categoryIcon": "🎉",
    "gradient": "from-pink-400 via-rose-600 to-violet-700",
    "dateLabel": "Jan 14 – 17, 2027 (Thu–Sun of the third January weekend)",
    "months": [1],
    "durationDays": 4,
    "crowdLevel": "Extreme",
    "costLevel": "$$",
    "bestFor": ["Music & dance", "Food & drink", "Artisan markets", "Nightlife"],
    "description": "For four days, the blue-cobblestoned streets of Old San Juan overflow with hundreds of thousands of revelers: cabezudos (giant papier-mâché big-heads) parade with stilt-walkers and pleneros, artisan stalls fill the plazas, and live salsa, bomba, and reggaetón pour from every corner until late. 'La SanSe' marks the exuberant official end of Puerto Rico's famously long Christmas season.",
    "significance": "The festival began as a religious celebration on Calle San Sebastián honoring the street's namesake saint, faded, and was revived in 1970 by residents and parish leaders to fund neighborhood restoration. It has since become Puerto Rico's largest cultural celebration - a defiant, joyful assertion of Puerto Rican identity, music, and craft traditions.",
    "highlights": [
      "The cabezudos parade - beloved big-headed figures of Puerto Rican folk characters",
      "Live bomba y plena and troubadour music in the plazas",
      "Hundreds of artisans selling santos, vejigante masks, and crafts"
    ],
    "tips": [
      "Don't even try to drive into Old San Juan - use the free park-and-ride shuttles or taxis/rideshares to the perimeter and walk in.",
      "Go on Thursday or during daytime hours for the artisan market and family atmosphere; Friday and Saturday nights are wall-to-wall party.",
      "Book San Juan hotels months ahead, wear real shoes for cobblestones, and carry a refillable water bottle - January sun is still strong."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Fiestas_de_la_Calle_San_Sebastián,_San_Juan,_Puerto_Rico.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Gabriela M.", "rating": 5, "year": 2025, "comment": "Dancing to live plena under the balconies of Calle San Sebastián at midnight - pure joy. The crowds are intense but friendly." },
      { "author": "Luis Á.", "rating": 4, "year": 2024, "comment": "Daytime with the kids for cabezudos and piraguas, then back at night without them. Two festivals in one." },
      { "author": "Sarah K.", "rating": 4, "year": 2024, "comment": "We stayed in Condado and took the shuttle - painless. Buy artisan gifts here; quality beats any souvenir shop." },
      { "author": "Emilio R.", "rating": 3, "year": 2023, "comment": "Saturday night was too packed to move on the main street. Explore the parallel streets - same music, more room to breathe." }
    ]
  },
  {
    "id": "junkanoo",
    "name": "Junkanoo",
    "shortName": "Junkanoo",
    "city": "Nassau",
    "country": "Bahamas",
    "continent": "North America",
    "category": "Street Parade",
    "categoryIcon": "🥁",
    "gradient": "from-yellow-400 via-orange-500 to-pink-600",
    "dateLabel": "Dec 26, 2026 & Jan 1, 2027 - pre-dawn parades on Bay Street (roughly 1am–9am)",
    "months": [12, 1],
    "durationDays": 2,
    "crowdLevel": "High",
    "costLevel": "$$",
    "bestFor": ["Music & dance", "Spectacle", "Local culture", "Night owls"],
    "description": "In the small hours of Boxing Day and New Year's Day, Nassau's Bay Street erupts as rival Junkanoo groups - the Valley Boys, Saxons, Roots, One Family and more - 'rush' in waves of towering, intricately fringed crepe-paper costumes, driven by goatskin drums heated over fires, clanging cowbells, whistles, and blaring brass. It's a competition judged on music, costume, and performance, and the whole island stays up for it.",
    "significance": "Junkanoo descends from the Christmas-season celebrations of enslaved Africans in the Bahamas, who used their rare days of rest to parade in masks and homemade instruments - the name is often traced to the West African figure 'John Canoe.' Suppressed and revived over the centuries, it is now the Bahamas' defining national art form, with groups working nearly year-round in secret 'shacks' on their themed costumes.",
    "highlights": [
      "The 'rush' - waves of drummers, bell-ringers, and brass rolling down Bay Street",
      "Monumental crepe-paper costumes, some the size of parade floats, worn by one person",
      "The fierce, decades-old rivalry between groups like the Valley Boys and Saxons"
    ],
    "tips": [
      "The parades run from roughly 1–2am until after sunrise: nap on parade eve, then pick your window - many say the 3–6am rushes are the peak.",
      "Buy bleacher seats in advance for a guaranteed view, or stake out free spots on the side streets off Bay Street early.",
      "The Boxing Day and New Year's parades have different energy (and sometimes different winners) - if you can only do one, locals often favor New Year's."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Junkanoo.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Tanya R.", "rating": 5, "year": 2025, "comment": "The drums literally shake your ribcage. We did 2am–7am and watched the sun come up over Bay Street. Unreal." },
      { "author": "James F.", "rating": 5, "year": 2024, "comment": "Splurged on bleacher seats near Rawson Square - best decision. You see the judging-zone performances at full intensity." },
      { "author": "Michelle B.", "rating": 4, "year": 2024, "comment": "Bring layers; it gets surprisingly cool before dawn. Conch fritter stands keep you going all night." },
      { "author": "Andre H.", "rating": 4, "year": 2023, "comment": "Cruise-ship day trips can't see this - you must overnight in Nassau. Book Boxing Day hotels by October." }
    ]
  },
  {
    "id": "oruro-carnival",
    "name": "Oruro Carnival",
    "shortName": "Carnaval de Oruro",
    "city": "Oruro",
    "country": "Bolivia",
    "continent": "South America",
    "category": "Folk Carnival",
    "categoryIcon": "👹",
    "gradient": "from-red-600 via-purple-700 to-slate-900",
    "dateLabel": "Feb 5 – 9, 2027 (main Entrada procession Sat Feb 6)",
    "months": [2],
    "durationDays": 4,
    "crowdLevel": "Extreme",
    "costLevel": "$$",
    "bestFor": ["Folk dance", "Spectacle", "Indigenous culture", "Photography"],
    "description": "In this Andean mining city at 3,700 meters, some 28,000 dancers and 10,000 musicians in dozens of folkloric troupes perform a 20-hour, 4-kilometer procession to the Sanctuary of the Virgen del Socavón (Virgin of the Mineshaft). The famous Diablada leads the way - dancers in monstrous horned devil masks and embroidered capes enacting the battle between good and evil - followed by morenadas, caporales, and tinkus in a relentless river of color and brass.",
    "significance": "Oruro's carnival layers Catholic devotion to the Virgin over far older Uru and Andean ritual traditions tied to mountain and underworld deities honored by miners. Proclaimed a UNESCO Masterpiece of the Oral and Intangible Heritage of Humanity in 2001, it is South America's greatest folkloric event after Rio - but its heart is pilgrimage: every dancer performs as a vow to the Virgin, often for years running.",
    "highlights": [
      "The Diablada - devil dancers and the Archangel Michael battling along the route",
      "The Entrada's 48+ troupes dancing all day and night to the sanctuary",
      "Dancers unmasking and entering the Socavón sanctuary on their knees"
    ],
    "tips": [
      "Reserve grandstand/bleacher seats along the route and lodging months ahead - or stay in La Paz and take a pre-dawn bus (3–4 hours) on Entrada day.",
      "Acclimatize to the altitude for a couple of days first, and carry sun protection plus a rain poncho - February is Bolivia's wet season.",
      "Expect (and embrace) water balloons and foam spray - it's part of carnival - but keep cameras and phones in waterproof protection."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Diablada_de_Oruro_Bolivia.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Valeria Q.", "rating": 5, "year": 2025, "comment": "Twenty hours of dancers and the crowd never thinned. The Diablada masks up close are genuinely awe-inspiring." },
      { "author": "Thomas E.", "rating": 4, "year": 2024, "comment": "We day-tripped from La Paz on a 4am bus with reserved seats - smooth. Bring cash, layers, and a poncho." },
      { "author": "Camila F.", "rating": 5, "year": 2024, "comment": "Watching exhausted dancers remove their masks at the sanctuary in tears - that's when you understand this is faith, not a show." },
      { "author": "Nils B.", "rating": 4, "year": 2023, "comment": "The altitude hit me harder than expected. Two days in La Paz first and lots of coca tea made day two much better." }
    ]
  },
  {
    "id": "barranquilla-carnival",
    "name": "Barranquilla Carnival",
    "shortName": "Carnaval de Barranquilla",
    "city": "Barranquilla",
    "country": "Colombia",
    "continent": "South America",
    "category": "Carnival",
    "categoryIcon": "🌸",
    "gradient": "from-yellow-400 via-red-500 to-fuchsia-600",
    "dateLabel": "Feb 6 – 9, 2027 (Sat–Tue before Ash Wednesday; Batalla de Flores Sat Feb 6)",
    "months": [2],
    "durationDays": 4,
    "crowdLevel": "High",
    "costLevel": "$$",
    "bestFor": ["Folk dance", "Music", "Spectacle", "Local culture"],
    "description": "Colombia's biggest party - and one of the world's largest carnivals - fills Barranquilla with four days of parades led by the flower-float Batalla de Flores and the Gran Parada de Tradición. Costumed characters rule the streets: the big-nosed marimonda, the tiger-suited torito, blackened-and-painted Congo dancers, and whole troupes performing cumbia, mapalé, and garabato to non-stop drum and flute bands.",
    "significance": "Born in the 19th century at the mouth of the Magdalena River, the carnival fuses Indigenous, African, and European traditions from Colombia's entire Caribbean coast into a living museum of folk dance and music. UNESCO declared it a Masterpiece of the Oral and Intangible Heritage of Humanity in 2003. Its motto says it all: 'Quien lo vive, es quien lo goza' - who lives it is who enjoys it.",
    "highlights": [
      "Batalla de Flores - the grand Saturday float parade with the Carnival Queen",
      "Gran Parada de Tradición - pure folkloric groups, no floats, on Sunday",
      "The satirical funeral of Joselito Carnaval that closes the festival on Tuesday"
    ],
    "tips": [
      "Buy 'palco' (grandstand) seats along Vía 40 in advance for the big parades - shade and a guaranteed view are worth it in the coastal heat.",
      "Learn the character lore (marimonda, monocuco, torito) before you go - recognizing them makes the parades ten times richer.",
      "Hydrate constantly, use sunscreen, and expect flour and foam in the street parties; keep phones zipped away in dense crowds."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Carnaval_de_B.quilla..jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Paula V.", "rating": 5, "year": 2025, "comment": "The Gran Parada de Tradición beat the famous Saturday parade for me - pure dance, drums, and joy for six straight hours." },
      { "author": "Andrés C.", "rating": 5, "year": 2024, "comment": "Costeño hospitality is real. Strangers pulled us into their family's palco and fed us butifarra all afternoon." },
      { "author": "Emily J.", "rating": 4, "year": 2024, "comment": "It's HOT. Palco seats with shade, a hat, and constant water are non-negotiable. The night concerts go until dawn." },
      { "author": "Felipe R.", "rating": 4, "year": 2023, "comment": "Book flights early - the whole country converges on Barranquilla. Joselito's 'funeral' on Tuesday is hilarious and weirdly moving." }
    ]
  },
  {
    "id": "feria-de-las-flores",
    "name": "Feria de las Flores",
    "shortName": "Feria de las Flores",
    "city": "Medellín",
    "country": "Colombia",
    "continent": "South America",
    "category": "Flower Festival",
    "categoryIcon": "💐",
    "gradient": "from-emerald-400 via-teal-500 to-pink-500",
    "dateLabel": "Early August 2026 (~10 days; Desfile de Silleteros on the closing Sunday)",
    "months": [8],
    "durationDays": 10,
    "crowdLevel": "High",
    "costLevel": "$$",
    "bestFor": ["Flowers & gardens", "Local culture", "Music", "Family-friendly"],
    "description": "Medellín's beloved flower fair fills the 'City of Eternal Spring' with ten days of concerts, orchid exhibitions, a classic car parade, horse cavalcades, and street parties in every comuna. It all builds to the Desfile de Silleteros, when hundreds of flower farmers from the mountain village of Santa Elena march through the city carrying elaborate floral arrangements - some over 70 kg - strapped to their backs on wooden 'silletas.'",
    "significance": "The silleta was once a chair-like frame used to carry goods (and, in colonial times, people) over the Andes; Santa Elena's campesinos adapted it to haul flowers to market in Medellín. The fair, founded in 1957, turned that hard history into the city's proudest symbol of paisa identity and rural-urban connection, and the silletero tradition is recognized as national cultural heritage of Colombia.",
    "highlights": [
      "Desfile de Silleteros - flower farmers parading with monumental blooms on their backs",
      "Visiting silletero family farms in Santa Elena as the arrangements are built",
      "The classic car parade (Desfile de Autos Clásicos) and citywide free concerts"
    ],
    "tips": [
      "Buy ticketed seats for the Silleteros parade or arrive very early for a curbside spot along the route - it's the most in-demand event.",
      "Book a tour (or take the Metrocable + bus) to Santa Elena in the days before the parade to see silletas being assembled by the families.",
      "Medellín hotels fill and prices rise for the fair's two weekends; El Poblado and Laureles are convenient bases with easy metro access."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Desfile_de_Silleteros2007-(21)Medellin.JPG", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Isabela G.", "rating": 5, "year": 2025, "comment": "Seeing an 80-year-old silletero carry a flower disc bigger than he is, to a roaring crowd - I cried. Go to Santa Elena beforehand." },
      { "author": "Mark D.", "rating": 4, "year": 2024, "comment": "The fair is really a citywide party - half our favorite moments were free neighborhood concerts we stumbled into." },
      { "author": "Juliana T.", "rating": 5, "year": 2024, "comment": "Paisa pride is contagious. The orchid exhibition at the Botanical Garden is a peaceful counterpoint to the parades." },
      { "author": "Steven R.", "rating": 4, "year": 2023, "comment": "Parade day traffic is rough - take the metro and walk. Ticketed bleachers were worth it for the shade alone." }
    ]
  },
  {
    "id": "la-tirana-chile",
    "name": "Fiesta de La Tirana",
    "shortName": "La Tirana",
    "city": "La Tirana (Tarapacá)",
    "country": "Chile",
    "continent": "South America",
    "category": "Religious Festival",
    "categoryIcon": "🙏",
    "gradient": "from-stone-400 via-amber-600 to-red-700",
    "dateLabel": "Jul 12 – 17, 2026, climaxing on Jul 16 (feast of the Virgen del Carmen)",
    "months": [7],
    "durationDays": 7,
    "crowdLevel": "High",
    "costLevel": "$$",
    "bestFor": ["Religious tradition", "Folk dance", "Indigenous culture", "Photography"],
    "description": "Each July, a tiny Atacama Desert village of under a thousand residents receives more than 200,000 pilgrims honoring the Virgen del Carmen, Chile's patroness. Around 200 religious brotherhoods dance day and night for days - diabladas in horned masks, morenos, gitanos, and Andean troupes - filling the dusty plaza before the sanctuary with drums, brass bands, and fireworks, in Chile's largest religious festival.",
    "significance": "The festival blends Catholic Marian devotion with Aymara and Andean ritual traditions carried by nitrate-era miners and altiplano communities; its dances are vows of devotion (mandas) passed down through families, often danced for years in gratitude or petition. La Tirana is the heart of northern Chile's religious identity - a pilgrimage first, and a spectacle only second.",
    "highlights": [
      "Diablada troupes dancing before the Sanctuary of the Virgen del Carmen",
      "The midnight of July 15–16 - fireworks and thousands singing to greet the Virgin's day",
      "Pilgrims crossing the plaza on their knees to fulfill their vows"
    ],
    "tips": [
      "There is almost no lodging in the village: base yourself in Iquique or Pozo Almonte and come by bus/colectivo, or camp - book anything months ahead.",
      "Desert July means hot days and bitterly cold nights; bring layers, sun protection, and cash (services are basic and ATMs scarce).",
      "This is an act of faith, not a performance: don't obstruct dancers or the sanctuary, keep alcohol away from the ritual areas (it's traditionally a 'dry' feast), and ask before photographing pilgrims."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Fiesta_de_La_Tirana.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Constanza M.", "rating": 5, "year": 2025, "comment": "The midnight of the 15th, with fireworks over the desert and every band playing at once, is one of the most moving things I've witnessed." },
      { "author": "Pablo A.", "rating": 4, "year": 2024, "comment": "We stayed in Iquique and did two long day trips. Doable, but leave before dawn - the road in gets jammed." },
      { "author": "Hannah G.", "rating": 4, "year": 2024, "comment": "As an outsider I felt welcome, but follow the etiquette: this is devotion. The dancers' stamina across days is astonishing." },
      { "author": "Ignacio V.", "rating": 5, "year": 2023, "comment": "My grandmother danced her manda here for 12 years. Seeing the diablada masks unmask before the Virgin still gives me chills." }
    ]
  },
  {
    "id": "diablos-danzantes-venezuela",
    "name": "Diablos Danzantes de Corpus Christi",
    "shortName": "Diablos de Yare",
    "city": "San Francisco de Yare",
    "country": "Venezuela",
    "continent": "South America",
    "category": "Sacred Ritual",
    "categoryIcon": "✝️",
    "gradient": "from-red-500 via-red-700 to-stone-900",
    "dateLabel": "Corpus Christi: Thu May 27, 2027 (movable feast, 60 days after Easter)",
    "months": [5, 6],
    "durationDays": 2,
    "crowdLevel": "Medium",
    "costLevel": "$",
    "bestFor": ["Religious tradition", "Folk ritual", "Photography", "Off-the-beaten-path"],
    "description": "On the feast of Corpus Christi, the men (and now some women) of Yare's centuries-old brotherhood dress head-to-toe in red, don grotesque horned papier-mâché masks, and dance through the town to maracas and drums as 'promeseros' fulfilling lifelong vows. The ritual peaks when the devils dance backward to the church and finally kneel in surrender before the Blessed Sacrament - good triumphing over evil, every year, without fail.",
    "significance": "Dating to the 18th century, the Diablos Danzantes blend Spanish Catholic Corpus Christi ritual with African and Indigenous traditions preserved by Afro-Venezuelan communities. Eleven brotherhoods (cofradías) across Venezuela's central coast keep the practice alive - Yare's is the oldest and most famous - and UNESCO inscribed the Dancing Devils of Corpus Christi on its Intangible Cultural Heritage list in 2012. Membership is a sacred, often inherited, lifetime commitment.",
    "highlights": [
      "The devils' final surrender - masked dancers kneeling before the Eucharist",
      "Yare's iconic multi-horned masks, hand-built and painted by local artisans",
      "The procession of red-clad promeseros with maracas, crosses, and protective amulets"
    ],
    "tips": [
      "Check your government's travel advisory for Venezuela and arrange the visit with trusted local guides or contacts; go in a group and keep a low profile with valuables.",
      "Yare is about 1.5–2 hours from Caracas in the Valles del Tuy - visit as a day trip with arranged transport rather than staying overnight.",
      "This is a religious vow in action: give dancers space, don't wear devil masks yourself, and buy a small artisan mask as a respectful souvenir instead."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Diablos_Danzantes_de_Yare_11.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Mariana P.", "rating": 5, "year": 2024, "comment": "The moment the devils kneel at the church door, the whole plaza goes silent. One of the most powerful rituals I've ever seen." },
      { "author": "Carlos D.", "rating": 4, "year": 2024, "comment": "Went with family from the Tuy valleys - having local hosts made it easy and safe. The mask workshops are worth visiting." },
      { "author": "Sofía B.", "rating": 4, "year": 2023, "comment": "Small-town scale, huge spiritual weight. Bring cash, water, and patience; services in Yare are basic on the feast day." },
      { "author": "Liam H.", "rating": 4, "year": 2023, "comment": "Logistics from Caracas take planning in the current situation, but the cofradía members were incredibly welcoming and proud to explain the tradition." }
    ]
  },

  {
    "id": "venice-biennale",
    "name": "Venice Biennale (La Biennale di Venezia)",
    "shortName": "Venice Biennale",
    "city": "Venice",
    "country": "Italy",
    "continent": "Europe",
    "category": "Art Exhibition",
    "categoryIcon": "🎨",
    "gradient": "from-teal-500 via-sky-600 to-indigo-800",
    "dateLabel": "61st Art Biennale: through Nov 22, 2026 (art editions in even years, architecture in odd)",
    "months": [5, 6, 7, 8, 9, 10, 11],
    "durationDays": 197,
    "crowdLevel": "High",
    "costLevel": "$$$",
    "bestFor": ["Contemporary art", "Architecture", "City break", "Culture season"],
    "description": "For six months, Venice becomes the world's most important stage for contemporary art: national pavilions across the Giardini and the vast rope-works halls of the Arsenale present each country's chosen artists, while dozens of collateral exhibitions take over palazzos, churches, and warehouses across the whole city. Alternate years switch the spotlight to the Architecture Biennale in the same venues.",
    "significance": "Founded in 1895, the Biennale is the oldest and most prestigious recurring exhibition on earth - the 'Olympics of the art world' - and its Golden Lion awards can define artists' careers. The national-pavilion format makes it a rare place where countries speak to each other through art, and its offshoots now span architecture, cinema (the Venice Film Festival), dance, music, and theatre.",
    "highlights": [
      "The Giardini's historic national pavilions, each an architectural statement in itself",
      "The Arsenale - a curated main exhibition inside Venice's medieval shipyards",
      "Collateral shows in palazzos and churches you'd otherwise never enter"
    ],
    "tips": [
      "Two full days minimum: one for the Giardini, one for the Arsenale - comfortable shoes are non-negotiable.",
      "Visit in the shoulder months (May-June or September-October) to dodge both summer heat and peak crowds.",
      "Buy the multi-entry ticket if you can - one pass, both main venues, and re-entry on separate days."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Giardini_biennale_Brazilian_pavilion_2011.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Chiara B.", "rating": 5, "year": 2026, "comment": "The Arsenale alone took us six hours and we didn't want it to end. The setting is half the artwork." },
      { "author": "Daniel R.", "rating": 5, "year": 2024, "comment": "Went in late October - thin crowds, golden light on the lagoon, and we walked straight into every pavilion." },
      { "author": "Sofia M.", "rating": 4, "year": 2024, "comment": "Don't skip the collateral events - a show in a crumbling palazzo on the Grand Canal beat half the official pavilions." },
      { "author": "Owen T.", "rating": 4, "year": 2022, "comment": "Two days was barely enough. Book the multi-day ticket and split Giardini and Arsenale across separate mornings." }
    ]
  },
  {
    "id": "edinburgh-fringe",
    "name": "Edinburgh Festival Fringe",
    "shortName": "Edinburgh Fringe",
    "city": "Edinburgh",
    "country": "Scotland, UK",
    "continent": "Europe",
    "category": "Performing Arts",
    "categoryIcon": "🎭",
    "gradient": "from-fuchsia-600 via-purple-700 to-indigo-800",
    "dateLabel": "Aug 7 - 31, 2026",
    "months": [8],
    "durationDays": 25,
    "crowdLevel": "Extreme",
    "costLevel": "$$$",
    "bestFor": ["Comedy & theatre", "Street performance", "Nightlife", "Discovery"],
    "description": "The world's largest arts festival swallows Edinburgh whole every August: over 3,000 shows a day across hundreds of venues - from grand theatres to pub basements, shipping containers, and moving buses - spanning comedy, theatre, cabaret, circus, and everything unclassifiable, while the Royal Mile becomes a nonstop gauntlet of street performers and flyer-wielding casts.",
    "significance": "Born in 1947 when eight uninvited theatre companies turned up alongside the official Edinburgh International Festival and performed anyway, the Fringe enshrined its founding principle in its name: no curation, no selection - anyone with a show and a venue can perform. That open-access model made it the launchpad for generations of comedy and theatre careers, from future Pythons to countless stand-up stars.",
    "highlights": [
      "The Royal Mile in full flow - street performers, pipers, and casts pitching their shows",
      "Landing on a brilliant unknown show in a 40-seat basement before anyone's heard of it",
      "Late-night comedy and cabaret running well past midnight across the city"
    ],
    "tips": [
      "Book accommodation absurdly early (by spring) or commute in from Glasgow - August prices in Edinburgh are the UK's most notorious.",
      "Mix two or three booked 'sure things' a day with impulse picks from flyers and half-price ticket boards - discovery is the point.",
      "Pack for four seasons in one day: an Edinburgh August serves sun, wind, and sideways rain before lunch."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Edinburgh_fringe_royal_mile_street_performance.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Hamish D.", "rating": 5, "year": 2025, "comment": "Saw eleven shows in three days, four were brilliant, one was life-changing, two were gloriously terrible. That ratio IS the Fringe." },
      { "author": "Laura K.", "rating": 4, "year": 2024, "comment": "Stayed in Glasgow and trained in daily - saved a fortune and the last train home was full of comedians doing bits." },
      { "author": "Tom W.", "rating": 5, "year": 2024, "comment": "The free-fringe shows in pub back rooms were some of our favourites. Bring cash for the bucket at the end." },
      { "author": "Anja P.", "rating": 4, "year": 2023, "comment": "Overwhelming in the best way, but plan rest days - three shows a day for a week broke me by Thursday." }
    ]
  },
  {
    "id": "mongol-derby",
    "name": "Mongol Derby",
    "shortName": "Mongol Derby",
    "city": "The steppe (route changes yearly)",
    "country": "Mongolia",
    "continent": "Asia",
    "category": "Endurance Race",
    "categoryIcon": "🐎",
    "gradient": "from-emerald-600 via-lime-600 to-amber-600",
    "dateLabel": "Early-mid August 2026 (~10-day race)",
    "months": [8],
    "durationDays": 10,
    "crowdLevel": "Low",
    "costLevel": "$$$$",
    "bestFor": ["Extreme adventure", "Horseback riding", "Nomadic culture", "Bucket list"],
    "description": "Widely called the world's longest and toughest horse race: riders cover roughly 1,000 kilometres of open Mongolian steppe over about ten days, changing between semi-wild local horses every 40 kilometres at herder-run stations, navigating alone by GPS, and sleeping in gers with nomadic families or under the stars. Around 40 riders start each year; injuries and retirements are routine, and simply finishing is the achievement.",
    "significance": "The race recreates Genghis Khan's 13th-century Örtöö - the horse messenger relay system that carried news across the largest land empire in history at unheard-of speed. Run since 2009 with the blessing and participation of hundreds of herder families who supply and care for the horses, it doubles as a working showcase of Mongolia's living horse culture, where children learn to ride before they can walk.",
    "highlights": [
      "Riding half-wild Mongolian horses across terrain unchanged since the Khan's messengers crossed it",
      "Overnighting with nomadic herder families at the horse stations",
      "The finish line - fewer than half of some years' fields reach it"
    ],
    "tips": [
      "This is a competitor's event, not a spectator one - entry runs around £14,500, applications open a year-plus ahead, and organisers vet riding experience seriously.",
      "Train hard before you come: expect 10-13 hours a day in the saddle, and most retirements are from injury and exhaustion in the first days.",
      "Not ready to race? Mongolia's Naadam festival each July offers the country's horse racing, wrestling, and archery as a spectacular - and spectatable - alternative."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Naadam_2023_-_Horse_racing_11.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Kate F.", "rating": 5, "year": 2025, "comment": "The hardest and best thing I've ever done. Day three I wanted to quit; day ten I cried at the finish. The herder families made the whole race." },
      { "author": "Josh M.", "rating": 5, "year": 2024, "comment": "You are handed a semi-wild horse 25+ times and expected to cope. If that sentence excites rather than terrifies you, apply." },
      { "author": "Elin S.", "rating": 4, "year": 2024, "comment": "Broke two ribs on day five and finished anyway - the medics are excellent and the steppe is worth every bruise." },
      { "author": "Marco V.", "rating": 4, "year": 2023, "comment": "Went as support crew for a rider. Even from the stations, watching the steppe swallow the field each morning was extraordinary." }
    ]
  },
  {
    "id": "palio-di-siena",
    "name": "Palio di Siena",
    "shortName": "Palio di Siena",
    "city": "Siena",
    "country": "Italy",
    "continent": "Europe",
    "category": "Historic Horse Race",
    "categoryIcon": "🏇",
    "gradient": "from-amber-600 via-orange-700 to-red-800",
    "dateLabel": "Jul 2 & Aug 16 every year - next: Aug 16, 2026",
    "months": [7, 8],
    "durationDays": 4,
    "crowdLevel": "Extreme",
    "costLevel": "$$",
    "bestFor": ["History & tradition", "Spectacle", "Italian culture", "Photography"],
    "description": "Ten of Siena's seventeen contrade (medieval neighbourhoods) race bareback horses three laps around the shell-shaped Piazza del Campo in a race lasting barely 90 seconds - preceded by four days of trials, contrada dinners in the streets, blessings of horses inside churches, and a two-hour Renaissance costume procession. The piazza packs with tens of thousands standing free in the centre while the city vibrates with centuries-old rivalries.",
    "significance": "Run in essentially its current form since 1633, the Palio is not a re-enactment but the living heart of Sienese identity: every citizen belongs to a contrada from birth, with its own church, museum, baptismal font, and sworn rivals. Victory brings a year of glory and the painted silk banner (the palio itself); the intensity of neighbourhood loyalty around it has few parallels anywhere in Europe.",
    "highlights": [
      "The 90-second race itself - bareback riders hurtling around a piazza lined with mattresses at the deadliest corner",
      "The Corteo Storico - a two-hour procession of 600+ participants in Renaissance dress",
      "Contrada life around race days: street dinners, drumming, flag-throwing, and the blessing of each horse in its contrada church"
    ],
    "tips": [
      "Standing in the piazza centre is free but you must enter hours early, and exits close before the race - bring water, a hat, and patience for the heat.",
      "Balcony and grandstand seats with a guaranteed view sell through agencies months ahead at steep prices - book by early spring.",
      "Come two or three days early for the trial races (prove) and contrada dinners - many visitors find them more atmospheric than race day itself."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Il_Palio_di_Siena_luglio_2008_1.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Giulia T.", "rating": 5, "year": 2025, "comment": "Ninety seconds of race, four days of atmosphere, a lifetime of memory. Eat at a contrada dinner if you possibly can - strangers welcomed us like family." },
      { "author": "Ben H.", "rating": 4, "year": 2024, "comment": "Stood in the campo centre: unforgettable but brutal. Five hours in July sun with no exit - bring twice the water you think." },
      { "author": "Martina L.", "rating": 5, "year": 2024, "comment": "Watching a horse blessed inside a church, to total silence, then the whole contrada erupting outside - nothing prepared me for that." },
      { "author": "Steve P.", "rating": 4, "year": 2023, "comment": "We paid for a balcony spot and it was worth every euro for my parents. The piazza crush is a young person's game." }
    ]
  },
  {
    "id": "venice-film-festival",
    "name": "Venice International Film Festival",
    "shortName": "Venice Film Festival",
    "city": "Venice Lido",
    "country": "Italy",
    "continent": "Europe",
    "category": "Film Festival",
    "categoryIcon": "🎬",
    "gradient": "from-red-600 via-rose-700 to-slate-900",
    "dateLabel": "Late Aug - early Sep 2026 (83rd edition; exact dates set by La Biennale)",
    "months": [8, 9],
    "durationDays": 11,
    "crowdLevel": "High",
    "costLevel": "$$$$",
    "bestFor": ["Cinema", "Star-spotting", "Glamour", "City break"],
    "description": "The world's oldest film festival turns the Lido - Venice's beach island - into cinema's most glamorous fortnight: world premieres compete for the Golden Lion in the historic Palazzo del Cinema, stars arrive by water taxi to the red carpet, and unlike some industry-only festivals, the public can buy tickets to screenings, including premieres, and line the barriers within metres of the carpet.",
    "significance": "Founded in 1932 as part of the Venice Biennale, it is the original film festival - the model every other one followed - and its Golden Lion is among cinema's most coveted prizes. In recent decades it has become the traditional launchpad of the awards season, with a long run of premieres that went on to win Oscars, all set against the only red carpet in the world that guests reach by boat.",
    "highlights": [
      "Stars arriving by water taxi to the red carpet - a uniquely Venetian spectacle",
      "Public tickets to world premieres in the Sala Grande",
      "The Lido's beach-town festival atmosphere, a vaporetto ride from Venice proper"
    ],
    "tips": [
      "Public tickets go on sale online in the weeks before the festival - premieres sell out in minutes, but daytime repeat screenings are very gettable.",
      "Stay in Venice proper or on the Lido's quieter end; the vaporetto to the festival runs late and beats Lido hotel premiums.",
      "No ticket needed for the red carpet barriers - claim a spot by late afternoon for the big evening premieres."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Venice_2020_Red_Carpet.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Alessandra V.", "rating": 5, "year": 2025, "comment": "Bought a public ticket to a world premiere and sat two rows behind the director. No other festival lets you do that." },
      { "author": "James C.", "rating": 4, "year": 2024, "comment": "The water-taxi arrivals are the best free show in cinema. We watched from the barriers with spritzes from the kiosk." },
      { "author": "Noemi F.", "rating": 5, "year": 2024, "comment": "September on the Lido: morning swim, afternoon premiere, evening in Venice. The most civilised festival on earth." },
      { "author": "Priya D.", "rating": 4, "year": 2023, "comment": "Set ticket alarms - the Sala Grande premieres vanished in minutes. Daytime screenings were easy though, and often had the cast present." }
    ]
  },
  {
    "id": "frieze-london",
    "name": "Frieze London",
    "shortName": "Frieze London",
    "city": "London",
    "country": "UK",
    "continent": "Europe",
    "category": "Art Fair",
    "categoryIcon": "🖼️",
    "gradient": "from-slate-600 via-violet-700 to-fuchsia-700",
    "dateLabel": "Mid-October 2026 (Regent's Park; run together with Frieze Masters)",
    "months": [10],
    "durationDays": 5,
    "crowdLevel": "High",
    "costLevel": "$$$",
    "bestFor": ["Contemporary art", "People-watching", "Gallery hopping", "City break"],
    "description": "For one October week, two vast bespoke tents in Regent's Park hold the centre of the global art world: Frieze London gathers the leading contemporary galleries from dozens of countries, while its sibling fair Frieze Masters, a walk away across the park, spans everything from antiquities to 20th-century masters. Around them, all of London joins in - major auctions, museum openings, and gallery parties make it the city's defining art week.",
    "significance": "Launched in 2003 by the founders of frieze magazine, the fair rewired London's art calendar and helped cement the city as Europe's contemporary-art capital, spawning sister fairs in New York, Los Angeles, and Seoul. Frieze Sculpture, its free outdoor exhibition of large-scale works in Regent's Park's English Gardens, opens weeks earlier and remains one of London's best free art experiences.",
    "highlights": [
      "The main fair - hundreds of the world's top galleries under one roof",
      "Frieze Masters - six millennia of art in a single tent across the park",
      "Frieze Sculpture - free monumental works dotted through Regent's Park"
    ],
    "tips": [
      "Buy timed tickets well ahead and go on a weekday morning - Saturday afternoons are shoulder-to-shoulder.",
      "The combined Frieze London + Masters ticket is the better deal, connected by a pleasant walk through the park.",
      "No ticket budget? Frieze Sculpture in the English Gardens is completely free, and London's museums time their biggest openings to fair week."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Frieze_Art_Fair_2007_(1676072946).jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Olivia H.", "rating": 5, "year": 2025, "comment": "Frieze Masters stole the show for me - Egyptian antiquities three booths from a Picasso. Where else?" },
      { "author": "Raj P.", "rating": 4, "year": 2024, "comment": "Went Thursday at opening and had an hour of calm before the crowds. By 2pm it was a fashionable crush." },
      { "author": "Emma S.", "rating": 4, "year": 2024, "comment": "The free sculpture park was the surprise highlight - we picnicked among million-pound artworks." },
      { "author": "Lucas W.", "rating": 4, "year": 2023, "comment": "The people-watching rivals the art. Budget for the week around it too - the gallery openings across Mayfair are free and superb." }
    ]
  },
  {
    "id": "art-basel-miami",
    "name": "Art Basel Miami Beach",
    "shortName": "Art Basel Miami",
    "city": "Miami Beach, Florida",
    "country": "USA",
    "continent": "North America",
    "category": "Art Fair",
    "categoryIcon": "🌴",
    "gradient": "from-cyan-500 via-fuchsia-600 to-orange-500",
    "dateLabel": "Early December 2026 (the anchor of Miami Art Week)",
    "months": [12],
    "durationDays": 5,
    "crowdLevel": "Extreme",
    "costLevel": "$$$$",
    "bestFor": ["Contemporary art", "Nightlife", "People-watching", "Winter sun"],
    "description": "The Americas' biggest art fair takes over the Miami Beach Convention Center each December with nearly 300 leading galleries, while the surrounding Miami Art Week explodes across the city: a dozen satellite fairs, museum openings, the Wynwood murals district in overdrive, beachfront installations, and a nightlife calendar of brand parties and pop-ups that has become a spectacle in its own right.",
    "significance": "Launched in 2002 as the Swiss fair Art Basel's American edition, it transformed Miami from an art-world afterthought into the hemisphere's art capital and December's unmissable market moment. Its cultural ripple effects reshaped the city itself - Wynwood's warehouse murals, the Pérez and ICA museums' rise, and the Design District all grew in its orbit.",
    "highlights": [
      "The main fair - nearly 300 top galleries from across the globe",
      "Miami Art Week's satellite fairs and beachfront installations",
      "Wynwood Walls and the city's museums at their year-round peak"
    ],
    "tips": [
      "Book flights and hotels by early autumn - Art Week is Miami's priciest and most sold-out stretch of the year.",
      "Buy fair tickets online ahead and go early on a weekday; save the satellite fairs (many cheaper or free) for afternoons.",
      "Skip driving - traffic seizes up across the causeways all week; rideshares, the free trolleys, and walking Miami Beach work far better."
    ],
    "image": { "url": "https://commons.wikimedia.org/wiki/Special:FilePath/Art_Basel_Miami_Beach_2021_03.jpg", "credit": "Photo via Wikimedia Commons" },
    "reviews": [
      { "author": "Isabella R.", "rating": 5, "year": 2025, "comment": "The main fair is world-class but Art Week is the real event - we saw as much great art free in Wynwood and the satellites as inside the convention center." },
      { "author": "Derek J.", "rating": 4, "year": 2024, "comment": "Booked our hotel in September and still paid double normal rates. December in Miami is its own economy." },
      { "author": "Camille N.", "rating": 4, "year": 2024, "comment": "Do NOT rent a car. We walked and trolleyed everywhere while friends sat in causeway traffic for hours." },
      { "author": "Andre M.", "rating": 5, "year": 2023, "comment": "Seventy-degree beach mornings and Basquiats by afternoon. The perfect December escape if you plan early." }
    ]
  }
];

export function getEventById(id) {
  return EVENTS.find((e) => e.id === id);
}

export function averageRating(event) {
  if (!event.reviews || !event.reviews.length) return null;
  const sum = event.reviews.reduce((a, r) => a + r.rating, 0);
  return Math.round((sum / event.reviews.length) * 10) / 10;
}
