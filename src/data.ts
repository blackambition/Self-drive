/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Experience, SelfDriveRoute, Accommodation, BlogPost, Testimonial, DifficultyLevel } from "./types";

// Asset paths
export const IMAGES = {
  heroSunset: "/src/assets/images/kunene_hero_sunset_1783515287102.jpg",
  overlandMarienfluss: "/src/assets/images/marienfluss_overland_1783515313849.jpg",
  epupaFalls: "/src/assets/images/epupa_falls_oasis_1783515329768.jpg",
  himbaVillage: "/src/assets/images/himba_culture_village_1783515344980.jpg",
  fallback: "https://picsum.photos/seed/kunene/800/600",
};

export const experiences: Experience[] = [
  {
    id: "exp-1",
    title: "Authentic Himba Village Visit with Local Guide",
    slug: "authentic-himba-village-visit",
    shortDescription: "A deeply respectful, guided encounter with a semi-nomadic Himba community near Opuwo, led by a local English-speaking translator.",
    longDescription: "Gain a meaningful understanding of Himba cultural heritage and daily life. You will be accompanied by an accredited local guide who acts as your translator and ensures strict cultural etiquette is followed. This experience is community-managed: a portion of your fee is used to purchase traditional gifts (such as maize meal, tea, and cooking oil) for the family, and the remaining proceeds go directly into the village's community fund.",
    category: "Village Visit",
    duration: "Half-Day (3-4 hours)",
    priceNad: 1200,
    maxGroupSize: 6,
    rating: 4.9,
    reviewsCount: 34,
    image: IMAGES.himbaVillage,
    gallery: [
      IMAGES.himbaVillage,
      IMAGES.heroSunset,
      "https://picsum.photos/seed/himbatour1/800/600",
    ],
    whatsIncluded: [
      "Authorized English-speaking Himba translator and guide",
      "Traditional gift pack (maize meal, sugar, oil, tea) presented to the Village Headman",
      "Direct financial contribution to the local community fund",
      "Guided walk through the cattle kraal, sacred fire (Okuruwo), and clay dome-shaped huts",
      "Demonstration of traditional cosmetic paste preparation (otjize) and leatherwork",
    ],
    whatsNotIncluded: [
      "4x4 transport to the village (can be arranged from Opuwo for extra fee)",
      "Tips or gratuities for your guide",
      "Purchases of optional handcrafted brass or clay jewelry directly from artisans",
    ],
    responsibleNotes: [
      "Always ask permission before taking photos of individuals.",
      "Dress conservatively (avoid revealing beachwear).",
      "Do not hand out sweets or money directly to children; it disrupts local dentist care and encourages begging.",
      "Wait for the guide to introduce you to the sacred fire (Okuruwo) before crossing it.",
    ],
    location: "25km North-West of Opuwo",
    languages: ["English", "German", "Otjiherero"],
    guideProfile: {
      name: "Uarije Karutja",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
      bio: "Born and raised near Opuwo, Uarije has been translating and facilitating respectful cultural exchanges for over 10 years. He is passionate about preserving Himba traditions while supporting community education.",
    },
  },
  {
    id: "exp-2",
    title: "Traditional Himba Craft & Weaving Workshop",
    slug: "himba-craft-weaving-workshop",
    shortDescription: "Learn the intricate art of Himba leather braiding and brass jewelry crafting from local master artisans in Opuwo.",
    longDescription: "Step into the shade of a mopane tree and join Himba craftswomen for an immersive, hands-on workshop. You will learn how leather is cured and dyed with red ochre, and try your hand at weaving copper and brass wire into traditional bracelets. All tools and raw materials are supplied, and you get to keep the beautiful souvenir you create.",
    category: "Craft Workshop",
    duration: "2 hours",
    priceNad: 750,
    maxGroupSize: 4,
    rating: 4.8,
    reviewsCount: 16,
    image: "https://picsum.photos/seed/craft/800/600",
    gallery: [
      "https://picsum.photos/seed/craft/800/600",
      IMAGES.himbaVillage,
    ],
    whatsIncluded: [
      "All workshop materials (cured leather, ochre, copper wire, brass beads)",
      "One-on-one tutoring from experienced Himba craftswomen",
      "Local translator/facilitator",
      "Take-home souvenir made by you",
      "Mineral water and traditional rooibos tea",
    ],
    whatsNotIncluded: [
      "Transport to Opuwo Craft Center",
    ],
    responsibleNotes: [
      "100% of the crafting fee goes directly to the participating women.",
      "Photography is allowed and encouraged during the crafting process.",
    ],
    location: "Opuwo Craft Center, Opuwo",
    languages: ["English", "Otjiherero"],
    guideProfile: {
      name: "Tjikuije Ndjai",
      avatar: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150",
      bio: "Tjikuije is a master metal-smith and leather artisan from the outskirts of Opuwo. She leads the craft cooperative and is a proud mother of four.",
    },
  },
  {
    id: "exp-3",
    title: "Epupa Falls Guided Cultural Hike & River Safari",
    slug: "epupa-falls-cultural-hike",
    shortDescription: "A stunning walking trail along the Kunene River gorge, combining geology, ancient baobabs, birdwatching, and a local Himba fishing village.",
    longDescription: "Walk along the roaring waters of Epupa Falls where the Kunene River plunges into a network of rugged chasms. Your local guide will showcase the incredible birdlife, point out rare medicinal plants, and introduce you to community-run conservation initiatives along the Angolan border.",
    category: "Cultural Walk",
    duration: "Half-Day (4 hours)",
    priceNad: 800,
    maxGroupSize: 8,
    rating: 4.9,
    reviewsCount: 28,
    image: IMAGES.epupaFalls,
    gallery: [
      IMAGES.epupaFalls,
      "https://picsum.photos/seed/epupa2/800/600",
    ],
    whatsIncluded: [
      "Certified local nature and community guide",
      "Freshly prepared picnic snack with local ingredients",
      "Birdwatching scope use (spotting African Fish Eagles, herons)",
      "Drinking water refills (bring your own reusable bottle)",
      "Conservancy entrance fees",
    ],
    whatsNotIncluded: [
      "Transport to Epupa Falls (approx. 180km north of Opuwo on gravel)",
    ],
    responsibleNotes: [
      "Crocodiles are highly active in the Kunene River. Do not approach the water's edge or swim under any circumstances.",
      "Stay on marked trails to protect sensitive succulent species.",
    ],
    location: "Epupa Falls, Kunene River",
    languages: ["English", "French"],
    guideProfile: {
      name: "Johannes Ruiter",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
      bio: "Johannes is an expert naturalist and river guide who has lived in the Epupa area for over 15 years. He specializes in Kaokoland avian ecology and local folklore.",
    },
  },
  {
    id: "exp-4",
    title: "Opuwo Storytelling & Traditional Music Night",
    slug: "opuwo-storytelling-music-night",
    shortDescription: "An evening of historical folklore, traditional Otjiherero songs, and acoustic music around a crackling campfire in Opuwo.",
    longDescription: "Gather around the fire under a canopy of Namibian stars. Sip on a local craft beverage or herbal tea while elders share ancient legends of migration, dry seasons, and brave warriors. Listen to the unique rhythmic clapping and vocal melodies of traditional praise singing (Omitandu), providing a rare look into living oral history.",
    category: "Storytelling",
    duration: "Evening (2.5 hours)",
    priceNad: 950,
    maxGroupSize: 15,
    rating: 4.7,
    reviewsCount: 11,
    image: IMAGES.heroSunset,
    gallery: [
      IMAGES.heroSunset,
      "https://picsum.photos/seed/camp/800/600",
    ],
    whatsIncluded: [
      "Campfire setup and seating at our partner Opuwo cultural boma",
      "Traditional snacks (roasted wild beans, game biltong, and ash-baked bread)",
      "Local elder narrators and musical performers",
      "Traditional non-alcoholic beverages and herbal bush tea",
    ],
    whatsNotIncluded: [
      "Hotel pickup and drop-off",
    ],
    responsibleNotes: [
      "This evening represents sacred oral history. Recording audio or video is strictly prohibited, though photo taking around the campfire is allowed during set times.",
    ],
    location: "Opuwo cultural boma, Opuwo",
    languages: ["English", "German", "Otjiherero"],
    guideProfile: {
      name: "Tatekulu Kapi",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      bio: "Kapi is a respected community elder and custodian of oral history. He loves sharing the ancient tales of the desert nomads with travelers from around the world.",
    },
  },
];

export const selfDriveRoutes: SelfDriveRoute[] = [
  {
    id: "route-1",
    title: "The Ultimate Kaokoland Loop (Opuwo → Epupa → Marienfluss)",
    slug: "ultimate-kaokoland-loop",
    shortDescription: "A legendary overland itinerary for self-drive experts, spanning the rugged border tracks, spectacular Epupa Falls, and the majestic Marienfluss.",
    longDescription: "This digital guide is the ultimate blueprint for conquering Namibia's wildest region. It leads you north from Opuwo to Epupa Falls, then west along the technical riverine tracks, and finally down the breathtaking Marienfluss Valley. Warning: Van Zyl's Pass is extremely technical and should only be driven from East to West, never alone.",
    distanceKm: 680,
    durationDays: 6,
    difficulty: DifficultyLevel.ADVANCED,
    priceNad: 250,
    rating: 4.9,
    reviewsCount: 42,
    image: IMAGES.overlandMarienfluss,
    mapPreviewImage: "https://picsum.photos/seed/marienflussmap/800/600",
    whatsYouGet: [
      "Comprehensive 32-page PDF itinerary including daily milestones",
      "High-accuracy GPX track file optimized for Garmin, Gaia, and Maps.me",
      "Curated Google Maps layer link with camping spots, fuel stops, and hazards",
      "Complete Kunene river safety guide, 4x4 checklist, and tyre pressure guide",
      "Accurate road difficulty logs and deep sand driving tutorials",
    ],
    dayByDayOverview: [
      {
        day: 1,
        title: "Opuwo to Epupa Falls (C43)",
        description: "Stock up on food, fuel, and cash in Opuwo. Drive north on the gravel C43. The road is dusty with corrugations, taking about 3-4 hours. Arrive at Epupa Falls and camp under the palm trees.",
        distance: "180 km (Gravel)",
        accommodationSuggestion: "Epupa Falls Community Campsite",
      },
      {
        day: 2,
        title: "Explore Epupa & Kunene Gorge",
        description: "Join a local guide for an Epupa Falls hike, watch for crocodiles, and enjoy a cold drink at sunset looking over the gorge into Angola.",
        distance: "0 km (Rest Day)",
        accommodationSuggestion: "Epupa Falls Community Campsite or Omarunga Lodge",
      },
      {
        day: 3,
        title: "Epupa to Okongwati & Van Zyl's Pass Camp",
        description: "Head south and turn west toward Okongwati. The track becomes rocky and slow. Spend the night at the community campsite at the top of Van Zyl's Pass, preparing for tomorrow's descent.",
        distance: "110 km (Rough Tracks)",
        accommodationSuggestion: "Van Zyl's Pass Community Campsite",
      },
      {
        day: 4,
        title: "Conquer Van Zyl's Pass & Enter Marienfluss Valley",
        description: "Navigate the steep, rocky, and high-adrenaline Van Zyl's Pass descent (takes 3-4 hours for just 10km!). Engage low-range 4WD, deflate tyres, and use a spotter. Enter the stunning grass plains of Marienfluss.",
        distance: "70 km (Extreme 4x4)",
        accommodationSuggestion: "Camp Syncro (Kunene River Edge)",
      },
      {
        day: 5,
        title: "Explore the Marienfluss Valley",
        description: "Drive north to the Kunene River border. Look out for fairy circles in the golden desert grass. Respect local Himba families living in this hyper-arid valley.",
        distance: "60 km (Sand Tracks)",
        accommodationSuggestion: "Camp Syncro or Otjipahuriro Campsite",
      },
      {
        day: 6,
        title: "Marienfluss back to Opuwo via Rooidrum",
        description: "Drive south through Red Drum (Rooidrum) and return to Opuwo via the Joubert Pass. Celebrate your successful expedition with a cold Windhoek Lager!",
        distance: "260 km (Gravel & Sand)",
        accommodationSuggestion: "Opuwo Country Lodge",
      },
    ],
    practicalTips: [
      "Carry a minimum of 60 liters of fresh water and 40 liters of extra fuel in jerry cans.",
      "Bring two high-quality spare tyres and a reliable air compressor.",
      "Van Zyl's Pass should only be attempted by experienced 4x4 drivers in high-clearance low-range vehicles.",
      "Travel in a convoy of at least two vehicles for safety.",
    ],
    gpxFileName: "kunene_trails_ultimate_kaokoland.gpx",
    pdfFileName: "kunene_trails_ultimate_kaokoland_itinerary.pdf",
    googleMapsLayerUrl: "https://maps.google.com/kunene-trails-route-1-layer",
  },
  {
    id: "route-2",
    title: "The Desert Elephant Trail (Sesfontein to Purros)",
    slug: "desert-elephant-trail",
    shortDescription: "A classic 4x4 route through dry sandy riverbeds in search of Kaokoland's famous desert-adapted elephants and spectacular desert canyons.",
    longDescription: "Follow the dry Hoanib and Ganamub rivers from Sesfontein to the remote outpost of Purros. This route is famous for desert elephant herds, giraffes, and springboks walking amidst the barren dunes. Includes deep sand driving instructions and elephant safety protocols.",
    distanceKm: 210,
    durationDays: 3,
    difficulty: DifficultyLevel.MODERATE,
    priceNad: 300,
    rating: 4.8,
    reviewsCount: 29,
    image: IMAGES.heroSunset,
    mapPreviewImage: "https://picsum.photos/seed/purrosmap/800/600",
    whatsYouGet: [
      "Interactive GPX track for offline navigation",
      "Detailed 15-page PDF with riverbed safety codes",
      "Co-ordinates of known elephant drinking pools and safe wild camps",
      "Tyre pressure table for deep Kalahari sand",
    ],
    dayByDayOverview: [
      {
        day: 1,
        title: "Sesfontein to Hoanib Riverbed",
        description: "Depart Sesfontein, deflate tyres to 1.5 bar, and enter the spectacular sandy wash of the Hoanib River. Keep a lookout for ana trees which attract the desert-adapted elephants.",
        distance: "90 km (Deep Sand)",
        accommodationSuggestion: "Hoanib River Community Campsite",
      },
      {
        day: 2,
        title: "Hoanib to Purros (via Ganamub Pass)",
        description: "Conquer the scenic Ganamub rocky pass, descending into the wide valleys. Enter the Purros Conservancy, where Himba communities live alongside desert wildlife.",
        distance: "80 km (Sandy gravel)",
        accommodationSuggestion: "Purros Community Campsite",
      },
      {
        day: 3,
        title: "Explore Purros River Oasis",
        description: "Enjoy a morning guided walk along the sandy Hoarusib River. Visit a local desert Himba village and look for desert lions or elephants returning to the springs.",
        distance: "40 km (Tracks)",
        accommodationSuggestion: "Purros Community Campsite or Okahirongo Elephant Lodge",
      },
    ],
    practicalTips: [
      "Never park in active elephant paths or near water holes.",
      "If an elephant approaches, switch off your engine, remain quiet, and do not make sudden movements.",
      "Check local weather: flash floods in dry riverbeds can occur even if it is raining hundreds of kilometers away in the highlands.",
    ],
    gpxFileName: "kunene_trails_desert_elephant.gpx",
    pdfFileName: "kunene_trails_desert_elephant_guide.pdf",
    googleMapsLayerUrl: "https://maps.google.com/kunene-trails-route-2-layer",
  },
  {
    id: "route-3",
    title: "Kunene River Route (Ruacana to Epupa)",
    slug: "kunene-river-route",
    shortDescription: "A scenic route winding along the Angolan border on gravel roads, passing through baobab forests and rugged river canyons.",
    longDescription: "Drive parallel to the Kunene river, watching the landscape change from arid rocks to subtropical riverine forest. This route is moderate, with some rocky passes, but doesn't require extreme low-range crawling. Great for birdwatchers and photography enthusiasts.",
    distanceKm: 160,
    durationDays: 2,
    difficulty: DifficultyLevel.MODERATE,
    priceNad: 220,
    rating: 4.7,
    reviewsCount: 18,
    image: IMAGES.epupaFalls,
    mapPreviewImage: "https://picsum.photos/seed/kunenemap/800/600",
    whatsYouGet: [
      "Offline GPX route map file",
      "PDF itinerary covering border permits and points of interest",
      "Birdwatching guide and baobab photo spot coordinates",
    ],
    dayByDayOverview: [
      {
        day: 1,
        title: "Ruacana Falls to Swartbooisdrift",
        description: "Depart Ruacana and drive west along the river gorge. Visit the historic Dorsland Trekker monument. Camp on the lawns of the Kunene riverbank.",
        distance: "85 km (Gravel road)",
        accommodationSuggestion: "Kunene River Lodge or Community Campsite",
      },
      {
        day: 2,
        title: "Swartbooisdrift to Epupa Falls",
        description: "Drive through spectacular mountain curves and mopane plains. The road has several dry river crossings that can be rough. Arrive at Epupa Falls in time for sundowners.",
        distance: "75 km (Rough gravel)",
        accommodationSuggestion: "Epupa Falls Community Campsite",
      },
    ],
    practicalTips: [
      "Do not swim in the river due to heavy crocodile presence.",
      "Carry passport or identity documents as there are occasional police checkpoints near the Angolan border.",
    ],
    gpxFileName: "kunene_trails_river_route.gpx",
    pdfFileName: "kunene_trails_river_route_itinerary.pdf",
    googleMapsLayerUrl: "https://maps.google.com/kunene-trails-route-3-layer",
  },
];

export const accommodations: Accommodation[] = [
  {
    id: "stay-1",
    name: "Opuwo Country Lodge",
    slug: "opuwo-country-lodge",
    type: "Lodge",
    location: "Opuwo (On top of the hill)",
    shortDescription: "An elegant hilltop lodge offering panoramic views over Opuwo, with a beautiful infinity pool, restaurant, and luxury rooms.",
    longDescription: "The perfect base before heading deep into Kaokoland. Located on a hill standing over Opuwo, this lodge offers comfortable air-conditioned rooms, a lovely pool to wash off the gravel road dust, a bar with great local beers, and secure parking for 4x4 rigs. It is the ideal spot to reorganize your gear and enjoy a hot shower.",
    priceNadRange: "N$1,800 - N$3,200 per night",
    rating: 4.6,
    reviewsCount: 112,
    image: IMAGES.heroSunset,
    gallery: [IMAGES.heroSunset, "https://picsum.photos/seed/lodge1/800/600"],
    facilities: [
      "Infinity Swimming Pool",
      "Air Conditioning",
      "Restaurant & Bar",
      "Free High-speed Wi-Fi",
      "Secure 4x4 Parking",
      "Conference Center",
    ],
    is4x4Required: false,
    contactEmail: "reservations@opuwocountrylodge.com",
    websiteUrl: "https://www.opuwocountrylodge.com",
  },
  {
    id: "stay-2",
    name: "Epupa Falls Community Campsite",
    slug: "epupa-falls-community-campsite",
    type: "Community-Run",
    location: "Epupa Falls, Kunene River",
    shortDescription: "A beautiful, locally-run campsite located directly on the banks of the Kunene River under shady Makalani palm trees.",
    longDescription: "This community-managed camping site is located just meters from the falls. Enjoy grassy camping spots shaded by palm trees, clean flushing toilets, hot showers heated by solar geysers, and firewood for sale. 100% of camping fees directly benefit the Epupa Conservancy and the local Himba people, supporting school projects and clean water infrastructure.",
    priceNadRange: "N$250 per person per night",
    rating: 4.9,
    reviewsCount: 89,
    image: IMAGES.epupaFalls,
    gallery: [IMAGES.epupaFalls, "https://picsum.photos/seed/camp1/800/600"],
    facilities: [
      "Riverfront Campsites",
      "Shared Solar Showers & Toilets",
      "Braai / Barbecue Grills",
      "Local Firewood for Sale",
      "Local Himba Tour Guides Available",
      "Shade Trees & Grass Yards",
    ],
    is4x4Required: false,
    contactEmail: "bookings@epupaconservancy.org",
  },
  {
    id: "stay-3",
    name: "Okahirongo Elephant Lodge",
    slug: "okahirongo-elephant-lodge",
    type: "Eco-Lodge",
    location: "Purros, Hoarusib River Valley",
    shortDescription: "An ultra-luxurious eco-lodge hidden in the spectacular clay mountains of Purros, famous for desert elephant tracking.",
    longDescription: "For travelers seeking ultimate luxury and isolation. Okahirongo features mud-walled chalets that look like part of the surrounding landscape. Explore Purros with expert rangers to spot desert lions and elephants, then return to a fine-dining restaurant, open-air baths, and absolute peace in the Namibian wilderness.",
    priceNadRange: "N$8,500 - N$14,000 per night (All-inclusive)",
    rating: 4.9,
    reviewsCount: 45,
    image: IMAGES.overlandMarienfluss,
    gallery: [IMAGES.overlandMarienfluss, "https://picsum.photos/seed/purrosluxury/800/600"],
    facilities: [
      "Private Outdoor Showers",
      "Desert Swimming Pool",
      "Gourmet Restaurant & Wine Cellar",
      "Guided Desert Elephant Tracking",
      "Private airstrip access",
      "Solar Powered Eco-Infrastructure",
    ],
    is4x4Required: true,
    contactEmail: "info@okahirongolodge.com",
    websiteUrl: "https://www.okahirongo.com",
  },
  {
    id: "stay-4",
    name: "Purros Community Campsite",
    slug: "purros-community-campsite",
    type: "Community-Run",
    location: "Purros Valley, Hoarusib River",
    shortDescription: "Simple, highly authentic campsites shaded by ancient acacia trees, frequently visited by desert elephants walking through the camp.",
    longDescription: "A legendary camping stop for overlanders. The camps are spread far apart in the sandy Hoarusib riverbed, surrounded by wilderness. Each camp features a private open-air toilet and a bucket shower heated by firewood. Watch desert-adapted elephants walk past your tent (stay inside your vehicle/tent if they enter!).",
    priceNadRange: "N$280 per person per night",
    rating: 4.8,
    reviewsCount: 74,
    image: "https://picsum.photos/seed/purroscamp/800/600",
    gallery: ["https://picsum.photos/seed/purroscamp/800/600"],
    facilities: [
      "Secluded Camp-spots",
      "Private Bucket Showers & Toilets",
      "Trash Disposal Points",
      "Elephant-safe structures",
      "Campfire Braai pits",
    ],
    is4x4Required: true,
    contactEmail: "purroscamping@gmail.com",
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "post-1",
    title: "Himba Cultural Etiquette: Essential Do's and Don'ts for Travelers",
    slug: "himba-cultural-etiquette-dos-donts",
    excerpt: "Visiting a Himba village is an unforgettable cultural experience, but it requires deep respect and understanding. Learn how to be a welcomed guest.",
    content: `Visiting a Himba village (or *onganda*) is a rare privilege. The Himba people are one of Namibia's last semi-nomadic tribes, maintaining their beautiful culture and semi-arid lifestyle in Kaokoland despite the pressures of modern life.

To ensure your visit is supportive and respectful, keep these essential rules in mind:

### 1. Always Go With a Local Guide
Never drive into a Himba village on your own. It is the equivalent of a stranger walking into your living room unannounced. Always book an authorized guide from Opuwo or Epupa. The guide acts as your translator, explains the village layout, and introduces you to the elder or headman.

### 2. Present a Traditional Gift
When entering an *onganda*, it is custom to present a gift (known as a *gift of respect*) to the village headman. Your guide will help you buy these supplies in Opuwo. Proper gifts include:
- Maize meal (staple food)
- Cooking oil
- Tea leaves or sugar
- Yeast or salt

Do not give sweets, candies, or soft drinks. There is no dental care in these remote valleys, and sugary foods cause severe tooth decay, especially for children.

### 3. Respect the Sacred Fire (Okuruwo)
At the center of every Himba village stands the *Okuruwo*, the sacred ancestry fire. It represents the link between the living family, the cattle, and their ancestors. The fire must never be crossed by visitors. Your guide will show you where the fire is located—it usually sits on a straight path between the headman's hut and the cattle kraal. Always walk around it, never walk through this invisible line.

### 4. Photography Etiquette
Himba people are famous for their beautiful ochre-braided hair and leather attire. It is natural to want to take photos, but you must treat them with human dignity:
- **Always ask first**: Use your guide or gesture with your camera to ask for permission.
- **Show them the picture**: Let them see the screen afterwards—it builds wonderful trust and smiles!
- **Do not pay individuals for photos**: This turns people into photographic objects and causes severe arguments in the community. Instead, book community-managed tours where fees go to the collective village fund.

By following these simple steps, you ensure that tourism remains a force for cultural pride and economic support in the Kunene Region!`,
    image: IMAGES.himbaVillage,
    author: "Uarije Karutja",
    publishDate: "July 2, 2026",
    category: "Culture",
    readTime: "5 min read",
  },
  {
    id: "post-2",
    title: "Opuwo to Epupa Falls: Gravel Road Conditions & Safety Travel Guide",
    slug: "opuwo-to-epupa-falls-safety-guide",
    excerpt: "Planning to drive the C43 north to the waterfall? Read our latest road report covering gravel corrugations, riverbeds, and average drive times.",
    content: `The drive from Opuwo to Epupa Falls is one of Namibia’s classic gravel road routes. Covering roughly 180 kilometers of the C43 highway, it takes you from the bustling capital of Kunene directly to the peaceful oasis of the Kunene River.

Here is what you need to expect to drive it safely:

### The Road Surface (C43)
The entire route is gravel. Depending on when the government road-graders last passed through, you will encounter varying levels of:
- **Corrugations**: The vibrating 'washboard' surface. This can loosen bolts on your vehicle and cause you to lose traction if you drive too fast.
- **Deep Dust**: When trucks pass, visibility drops to zero. Slow down or pull over until the dust clears.
- **Sharp Rocks**: Kaokoland gravel is notoriously sharp, made of quartz and basalt. Punctures are very common.

### Essential Vehicle Requirements
Can you drive this in a sedan? While some rental sedans attempt it in the dry season, we **strongly recommend a high-clearance vehicle**, preferably a 4x4. The clearance is needed for dry river dips and rocky sections.

### Average Speed and Drive Time
Do not expect to drive at 100 km/h. A safe and comfortable speed is **60 - 80 km/h** on straight sections, dropping to **20 - 30 km/h** in winding mountain passes and dry river dips.
- **Total drive time**: Plan for **3.5 to 4 hours** of focused driving.

### Crucial Safety Tips
1. **Deflate Your Tyres**: Dropping your tyre pressure from 2.2 bar (standard tar road) to around **1.6 bar** increases your tyre's footprint, cushioning your suspension and drastically reducing the risk of a stone puncture.
2. **Watch for Livestock**: Himba cattle, goats, and donkeys graze along the road. They can run out unexpectedly. Slow down when passing herds.
3. **Refuel fully in Opuwo**: Opuwo is the last reliable place to get 50ppm diesel and unleaded petrol. Fill up your main tank and any jerry cans before heading north.

Drive carefully, enjoy the magnificent mopane forests, and we will see you at the waterfall!`,
    image: IMAGES.overlandMarienfluss,
    author: "Kunene Trails Team",
    publishDate: "June 25, 2026",
    category: "Safety",
    readTime: "4 min read",
  },
  {
    id: "post-3",
    title: "How to Prepare for the Remote Marienfluss Valley: A Self-Drive Checklist",
    slug: "how-to-prepare-marienfluss-valley",
    excerpt: "Headed to Namibia’s most isolated frontier? Here is our ultimate checklist covering water, fuel capacity, spares, and Van Zyl's pass rules.",
    content: `The Marienfluss Valley is one of Namibia's ultimate overland frontiers. Situated in the extreme north-west, bordered by the Kunene River and the dry Hartmann mountains, it offers jaw-dropping wilderness.

However, there is **no cell reception, no shops, no water supplies, and no fuel** for hundreds of kilometers. A breakdown here can be life-threatening without preparation.

### 1. Water is Life (Minimum 60 Liters)
Carry at least **10 liters of water per person per day**, with a 3-day buffer. Use heavy-duty water tanks inside your vehicle, not flimsy plastic bottles that can crack on rough corrugated roads.

### 2. Fuel Calculations
Calculate your vehicle's fuel range in heavy sand. A vehicle that uses 10L/100km on tar can easily use **18L - 25L/100km** in low-range 4x4 sand driving.
- You must carry enough fuel to go from Opuwo, down the pass, drive the valley, and return via Rooidrum to Opuwo (approx. 500km of heavy 4x4 driving).
- Bring at least **two 20L metal jerry cans** in addition to your vehicle's long-range tank.

### 3. Tyre Preparation & Spares
The rocks in the passes will shred cheap highway tyres. You must have:
- **All-Terrain (A/T) or Mud-Terrain (M/T)** tyres with robust 3-ply sidewalls.
- **Two identical spare tyres** in perfect condition.
- A **high-lift jack** or bottle jack with a flat wooden support plate (to prevent sinking in soft sand).
- A 12V air compressor and a tyre-repair plug kit.

### 4. Communication: Satellite is Essential
Do not rely on standard mobile networks. Once you cross Okongwati, signal is gone. You should hire:
- A **Satellite Phone** (Iridium network) or a **Garmin inReach** satellite messenger for emergencies.
- Let someone in Opuwo know your planned route and estimated return date.

Follow this checklist, respect the incredible desert landscapes, and enjoy a once-in-a-lifetime overland journey!`,
    image: IMAGES.heroSunset,
    author: "Johannes Ruiter",
    publishDate: "May 18, 2026",
    category: "Guides",
    readTime: "7 min read",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "test-1",
    name: "Dieter & Sabine Schmidt",
    country: "Munich, Germany",
    rating: 5,
    text: "We bought the Ultimate Kaokoland Loop route package and it was worth every cent. The GPX file was incredibly accurate, guiding us safely past Van Zyl's Pass directly to Camp Syncro. The safety tips and tyre pressure guidelines saved us from several punctures!",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100",
    tripType: "Self-Drive Overlanders",
  },
  {
    id: "test-2",
    name: "Amara Ndiaye",
    country: "Paris, France",
    rating: 5,
    text: "Our Himba village visit with Uarije was the highlight of our 3-week Namibia trip. It was so respectful. Having a local translator made all the difference; we had an amazing conversation with the village headman about cattle farming and rainfall.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100",
    tripType: "Cultural Experience",
  },
  {
    id: "test-3",
    name: "Mark & Lisa Vandermeer",
    country: "Utrecht, Netherlands",
    rating: 5,
    text: "Superb customer service. We wanted to customize our route from Purros down to Palmwag, and the Kunene Trails team helped us arrange a local guide and book community campsites. Authentic, local-first tourism. Strongly recommended!",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100",
    tripType: "Custom Route Planning",
  },
];
