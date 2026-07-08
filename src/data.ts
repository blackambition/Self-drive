/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Experience, SelfDriveRoute, Accommodation, BlogPost, Testimonial, DifficultyLevel, Product } from "./types";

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
    title: "Best time to spot desert-adapted wildlife",
    slug: "best-time-spot-desert-adapted-wildlife",
    excerpt: "Spotting Kunene's elusive desert-adapted elephants, black rhinos, and lions requires knowing the seasonal migrations and waterhole dynamics. Here is your local wildlife tracking guide.",
    content: `Spotting desert-adapted wildlife in the rugged Kunene Region is one of the most rewarding adventures in Africa. Unlike the lush national parks of other African nations, Kunene is a hyper-arid desert where animals have evolved incredible behaviors to survive without open water for days on end.

To increase your chances of witnessing these majestic creatures, timing and positioning are everything.

### 1. The Dry Season (June to October) — Peak Viewing
The absolute best time to spot desert-adapted elephants and black rhinos is during the cold, dry winter months. As water pools in the interior dry up entirely, family herds are forced to migrate along the sandy riverbeds of the Hoanib, Hoarusib, and Huab rivers.
- **Why it is great**: Animals congregate around the remaining natural springs and deep wells dug by hand in the sandy washes.
- **Where to go**: The Purros Conservancy and the Hoanib River gorge are prime locations.
- **What you will see**: Desert-adapted elephants shaking ana trees to drop seed pods, or gemsbok scaling high gravel ridges in the morning cool.

### 2. The Hot, Dry Months (November to December)
As temperatures soar before the summer rains, wildlife activity is highly concentrated. Elephants will bathe in the sand to cool down, and desert lions can occasionally be spotted tracking prey along the shaded canyon walls. Be prepared for extreme heat (often exceeding 40°C in Opuwo and Purros).

### 3. The Wet Season (January to April) — The Green Desert
When the ephemeral rivers flow, the desert transforms. Wildflowers and fresh grasses cover the clay plains of Purros and the Marienfluss.
- **The challenge**: Wildlife disperses deep into the mountains, away from the riverbeds, as water is now abundant. Tracking becomes highly difficult.
- **The reward**: Newborn calves and cubs, stunning green vistas, and spectacular birdwatching along the Kunene River.

**Pro Travel Tip**: When driving through these remote riverbeds, never approach an elephant on foot, and always keep a respectful distance of at least 50 meters in your 4x4.

---

*Ready to track Kunene's giants? Check out our dedicated GPS itinerary:*
**Recommended Route**: [The Desert Elephant Trail]`,
    image: "https://picsum.photos/seed/elephant/800/600",
    author: "Johannes Ruiter",
    publishDate: "July 5, 2026",
    category: "Wildlife",
    readTime: "5 min read",
    linkedRouteId: "route-2",
  },
  {
    id: "post-2",
    title: "Navigating the gravel roads of Kunene",
    slug: "navigating-gravel-roads-kunene",
    excerpt: "Gravel road corrugations, steep mountain passes, and sand tracks require specific driving skills and tyre setups. Learn how the locals navigate Kaokoland.",
    content: `Namibia’s Kunene Region (traditionally known as Kaokoland) is a self-drive paradise, but its gravel roads are notoriously unforgiving. From deep sandy river channels to the extreme rocky gradients of Van Zyl's Pass, driving here requires specialized preparation and respect.

Here is the ultimate guide to keeping your 4x4 on track and avoiding shredded tyres.

### 1. Tyre Pressure is Your Lifeline
The single most important rule of gravel driving is adjusting your tyre pressure. Do not run highway-inflated tyres (2.2+ bar) on Kaokoland gravel.
- **Standard Gravel (C43 to Epupa)**: Deflate to **1.6 bar**. This softens the ride over corrugated 'washboard' tracks and prevents sharp rocks from puncturing the tread.
- **Deep Sand (Purros riverbeds)**: Deflate to **1.2 bar** or lower. This widens the tyre's footprint, letting you float over soft Kalahari sand rather than digging in.
- **Sharp Rocks (Van Zyl's Pass)**: Maintain around **1.5 - 1.6 bar** to protect sidewalls from pinch-flats against jagged rocks.

### 2. Manage Your Speed
Corrugations can cause your vehicle to slide or lose braking control. Keep your speed between **60 - 80 km/h** on open gravel, and drop to **20 - 30 km/h** as soon as the track becomes winding or has blind dips.
- **Warning**: Dry river crossings often appear suddenly. If you hit a dry dip at 100 km/h, you risk destroying your suspension or rolling your vehicle.

### 3. Dust Visibility (The 'Whiteout')
When a heavy supply truck or another overland vehicle passes you, they will kick up a dense cloud of dust that completely blocks visibility.
- **Action**: Immediately slow down, pull slightly to the left, and wait for the air to clear. Never attempt to overtake in a dust cloud!

### 4. Carry the Right Recovery Gear
Never travel without:
- **Two high-quality spare tyres** (same size as your active tyres).
- A heavy-duty 12V air compressor.
- A reliable tyre pressure gauge.
- A robust tow strap and a spade.

---

*Planning a major overland loop? Get our highly accurate GPX tracks for peace of mind:*
**Recommended Route**: [The Ultimate Kaokoland Loop]`,
    image: IMAGES.overlandMarienfluss,
    author: "Kunene Trails Team",
    publishDate: "June 28, 2026",
    category: "Safety",
    readTime: "6 min read",
    linkedRouteId: "route-1",
  },
  {
    id: "post-3",
    title: "A day in the life of a Himba guide",
    slug: "day-in-the-life-himba-guide",
    excerpt: "What is it like to act as the cultural bridge between semi-nomadic villages and international overlanders? We spend a day on trail with Opuwo guide Uarije.",
    content: `To the casual traveler, the clay-domed huts and red-ochre hairstyles of the Himba people look like a scene from another century. But for local guide Uarije Karutja, this is simply home, family, and a living heritage that requires careful protection.

We spent a day in Opuwo with Uarije to understand how he balances modern tourism with centuries-old traditional values.

### 07:00 AM — Preparing the Gifts of Respect
Uarije's day starts at the Opuwo market. Before taking any traveler to a traditional *onganda* (Himba village), he hand-selects the traditional gifts of respect.
- "We never pay cash to individuals when entering a village," Uarije explains. "We buy staple foods—maize meal, sugar, cooking oil, and tea. This supports the whole village collectively and feeds families. It's how we show we are guests, not spectators."

### 09:00 AM — The Cultural Briefing
Before starting the 4x4 engine, Uarije meets his travelers in Opuwo. He conducts a thorough briefing on Himba etiquette.
- "I teach them about the *Okuruwo* (the sacred ancestry fire) and why we must never walk between it and the headman's hut. I explain that children shouldn't be handed sweets directly, as there are no dentists in the bush. Communication is the key to respect."

### 11:30 AM — Crossing the Threshold
Arriving at a village 30km west of Opuwo, Uarije approaches first. He greets the village elder in Otjiherero, asking for permission to bring guests inside the kraal.
Once welcomed, Uarije translates. He doesn't just show off the traditional *otjize* (the red-ochre paste Himba women use as sunscreen and soap); he facilitates genuine conversations. Travelers ask about rain patterns; Himba grandmothers ask where the travelers' families live and how many cattle they own.

### 03:00 PM — Direct Impact Auditing
Back at the cooperative office in Opuwo, Uarije logs the village visit. A portion of the traveler’s fee is deposited directly into the village's community well fund.
- "My job is to be a bridge," says Uarije. "When done right, tourism gives our youth a reason to be proud of their customs, while bringing clean water and school supplies to our community. It is a delicate balance, but it is our future."

---

*Experience a deeply respectful, guide-led cultural encounter with Uarije:*
**Recommended Tour**: [Authentic Himba Village Visit]`,
    image: IMAGES.himbaVillage,
    author: "Uarije Karutja",
    publishDate: "June 15, 2026",
    category: "Guides",
    readTime: "5 min read",
    linkedExperienceId: "exp-1",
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

export const products: Product[] = [
  {
    id: "prod-1",
    title: "Traditional Himba Otjize – 100g Jar",
    slug: "traditional-himba-otjize-100g",
    category: "Otjize & Body Care",
    priceNad: 220,
    compareAtPriceNad: 250,
    image: "https://picsum.photos/seed/otjize100/600/600",
    gallery: [
      "https://picsum.photos/seed/otjize100/600/600",
      "https://picsum.photos/seed/otjizecream/600/600"
    ],
    shortDescription: "Authentic cosmetic paste crafted from volcanic red ochre stone, unsalted butter fat, and aromatic mopane resin.",
    longDescription: "Otjize is the iconic red paste used by Himba women for centuries to protect their skin and hair from the harsh Kalahari sun and dry desert winds, serving as both a sunscreen and a deep skin conditioner. It is handmade in small batches by community elders in Opuwo using pure, ethnically-sourced red ochre dust, clarified butterfat (otjize), and a blend of crushed resin (omumbiri). This 100g jar is perfect as a skin ointment or an educational cultural keepsake.",
    stockQuantity: 45,
    isDigital: false,
    shipsFrom: "Opuwo, Kunene Region, Namibia",
    shippingClass: "International",
    makerStory: "Hand-blended by the Opuwo Women's Craft Cooperative, which supports local matriarchs and community schooling.",
    materials: ["Volcanic Red Ochre", "Clarified Butter Fat", "Omumbiri Resin"],
    careInstructions: "Store in a cool, dry place. For cosmetic use, test on a small patch of skin first.",
    tags: ["Handmade", "Cultural", "Best seller", "Skincare"],
    rating: 4.9,
    reviewsCount: 42
  },
  {
    id: "prod-2",
    title: "Traditional Himba Otjize – 250g Family Jar",
    slug: "traditional-himba-otjize-250g",
    category: "Otjize & Body Care",
    priceNad: 480,
    image: "https://picsum.photos/seed/otjize250/600/600",
    gallery: [
      "https://picsum.photos/seed/otjize250/600/600",
      "https://picsum.photos/seed/otjizecream/600/600"
    ],
    shortDescription: "A larger, family-sized portion of our pure, traditional red ochre and mopane paste.",
    longDescription: "Our larger 250g jar of traditional Himba Otjize. Clarified butter is carefully simmered and combined with ground iron-rich hematite (ochre) stone and ground omumbiri tree bark. Highly valued by travelers and overlanders seeking natural skin hydration, insect repellent, and sunburn relief.",
    stockQuantity: 30,
    isDigital: false,
    shipsFrom: "Opuwo, Kunene Region, Namibia",
    shippingClass: "International",
    makerStory: "Hand-ground by Himba artisans of the Purros Conservancy, with 100% of profits supporting community water boreholes.",
    materials: ["Clarified Butterfat", "Hematite Ochre Dust", "Omumbiri Bark"],
    careInstructions: "Keep jar sealed tightly when not in use. Do not expose to extreme direct sunlight.",
    tags: ["Family Size", "Natural", "Skincare"],
    rating: 4.8,
    reviewsCount: 19
  },
  {
    id: "prod-3",
    title: "Himba Otjize Gift Set – Otjize + Leather Bracelet",
    slug: "himba-otjize-gift-set",
    category: "Gift Sets & Bundles",
    priceNad: 390,
    compareAtPriceNad: 450,
    image: "https://picsum.photos/seed/giftset/600/600",
    gallery: [
      "https://picsum.photos/seed/giftset/600/600",
      "https://picsum.photos/seed/leatherbracelet/600/600"
    ],
    shortDescription: "An elegant gift set containing a 100g jar of authentic red ochre paste and a hand-braided leather bracelet.",
    longDescription: "An exceptional gift combination reflecting the visual pride of Kaokoland. It includes our flagship 100g jar of aromatic Otjize cream paired with a hand-woven leather bracelet crafted by master weavers. Ideal for enthusiasts of authentic African craft and ethical heritage.",
    stockQuantity: 15,
    isDigital: false,
    shipsFrom: "Opuwo, Kunene Region, Namibia",
    shippingClass: "International",
    makerStory: "A collaborative piece made by elders at the Opuwo craft market and young leather weavers from Epupa.",
    materials: ["Clarified Butter Fat", "Red Ochre Dust", "Cured Goat Leather", "Glass Beads"],
    careInstructions: "Avoid soaking the leather bracelet in water.",
    tags: ["Gift idea", "Handmade", "Bundle"],
    rating: 5.0,
    reviewsCount: 12
  },
  {
    id: "prod-4",
    title: "Himba-Style Leather Bracelet with Beads",
    slug: "himba-style-leather-bracelet",
    category: "Jewellery & Adornment",
    priceNad: 180,
    image: "https://picsum.photos/seed/bracelet/600/600",
    gallery: [
      "https://picsum.photos/seed/bracelet/600/600"
    ],
    shortDescription: "A hand-braided goat leather wristband adorned with traditional brass and glass beads.",
    longDescription: "These beautiful bracelets are crafted by young Himba women near Opuwo. Cured goat leather is softened, sliced into fine strips, and braided tightly around a core. Traditional brass coils and colored glass beads are woven in, representing cattle ownership and dry-season rainfall patterns.",
    variants: [
      {
        name: "Wrist Circumference",
        options: ["Small (15-17cm)", "Medium (18-20cm)", "Large (21-23cm)"]
      }
    ],
    stockQuantity: 60,
    isDigital: false,
    shipsFrom: "Opuwo, Kunene Region, Namibia",
    shippingClass: "Local",
    makerStory: "Woven by the Opuwo Young Girls' Weaving Circle, encouraging financial independence through heritage craft.",
    materials: ["Cured Leather", "Brass Spun Wire", "Colored Glass Seed Beads"],
    careInstructions: "Apply oil occasionally to keep the leather supple. Keep away from water.",
    tags: ["Best seller", "Handmade", "Jewellery"],
    rating: 4.7,
    reviewsCount: 25
  },
  {
    id: "prod-5",
    title: "Traditional Anklet – Copper & Beads",
    slug: "traditional-anklet-copper-beads",
    category: "Jewellery & Adornment",
    priceNad: 210,
    image: "https://picsum.photos/seed/anklet/600/600",
    gallery: [
      "https://picsum.photos/seed/anklet/600/600"
    ],
    shortDescription: "A heavy, traditional Himba-style anklet made of spun copper wire and local clay beads.",
    longDescription: "A representation of classic Kaokoland fashion. Himba women wear stacked anklets to protect their legs from snakebites and low thorny bush scrubs when herding cattle. Hand-coiled copper wire is wrapped around hard core fibers, offset by striking white and cobalt beads.",
    variants: [
      {
        name: "Anklet Diameter",
        options: ["S (8cm)", "M (9cm)", "L (10cm)"]
      }
    ],
    stockQuantity: 25,
    isDigital: false,
    shipsFrom: "Opuwo, Kunene Region, Namibia",
    shippingClass: "International",
    makerStory: "Forged by metal-smith elders near Okandjombo, preserving metal-spinning techniques over four generations.",
    materials: ["Spun Copper Wire", "Clay Core", "Local Glass Beads"],
    careInstructions: "Polish the copper with lemon juice to restore the bright luster.",
    tags: ["Jewellery", "Handmade", "Copper"],
    rating: 4.9,
    reviewsCount: 8
  },
  {
    id: "prod-6",
    title: "Carved Wooden Spoon – Himba Style",
    slug: "carved-wooden-spoon-himba",
    category: "Crafts & Home",
    priceNad: 160,
    image: "https://picsum.photos/seed/spoon/600/600",
    gallery: [
      "https://picsum.photos/seed/spoon/600/600"
    ],
    shortDescription: "Hand-carved mopane wood spoon with geometric heat-etched tribal patterns.",
    longDescription: "Carved from dense, insect-resistant mopane wood, these spoons are used in traditional Himba households for serving sour milk (omahere) and maize porridge. Each spoon is carved using traditional adzes, hand-sanded with wild leaves, and decorated using heated metal tips to etch geographic cattle marks.",
    stockQuantity: 35,
    isDigital: false,
    shipsFrom: "Opuwo, Kunene Region, Namibia",
    shippingClass: "Local",
    makerStory: "Carved by the Kaokoland Men's Woodworking Cooperative based in the remote Epupa region.",
    materials: ["Mopane Wood", "Wild Seed Oils"],
    careInstructions: "Hand wash only. Rub with food-safe oil every few months to prevent wood from drying out.",
    tags: ["Woodcraft", "Home decor", "Kitchenware"],
    rating: 4.6,
    reviewsCount: 14
  },
  {
    id: "prod-7",
    title: "Small Decorative Ochre Pot",
    slug: "small-decorative-ochre-pot",
    category: "Crafts & Home",
    priceNad: 190,
    image: "https://picsum.photos/seed/pot/600/600",
    gallery: [
      "https://picsum.photos/seed/pot/600/600"
    ],
    shortDescription: "A small, fire-baked clay container decorated with natural ochre dyes.",
    longDescription: "These miniature clay pots are traditionally used to store pure ground red ochre powder or fat-based cosmetics in Himba households. Hand-molded from riverbank clay near the Kunene River, sun-dried, and pit-fired with mopane bark. Decorated with geometric symbols using ochre slurry.",
    stockQuantity: 18,
    isDigital: false,
    shipsFrom: "Opuwo, Kunene Region, Namibia",
    shippingClass: "International",
    makerStory: "Molded by clay-artisans near Ruacana, celebrating ancient fire-pit pottery traditions.",
    materials: ["Kunene River Clay", "Bark Dye", "Red Ochre Powder"],
    careInstructions: "Handle with care. Decorative use only; not waterproof.",
    tags: ["Pottery", "Home decor", "Handmade"],
    rating: 4.8,
    reviewsCount: 22
  },
  {
    id: "prod-8",
    title: "Kunene Horizon – Unisex T-Shirt",
    slug: "kunene-horizon-unisex-tshirt",
    category: "Apparel (T-shirts)",
    priceNad: 320,
    compareAtPriceNad: 350,
    image: "https://picsum.photos/seed/tshirt1/600/600",
    gallery: [
      "https://picsum.photos/seed/tshirt1/600/600",
      "https://picsum.photos/seed/tshirtback1/600/600"
    ],
    shortDescription: "A screen-printed unisex cotton tee featuring the graphic outline of the Kaokoland mountains.",
    longDescription: "Celebrate the vast horizons of northwest Namibia. This premium heavyweight t-shirt is screen-printed in Windhoek using non-toxic inks on ethically sourced African organic cotton. It depicts the stunning, flat-topped mountain profiles of Purros under a radiant Namibian sun.",
    variants: [
      {
        name: "Size",
        options: ["S", "M", "L", "XL", "XXL"]
      },
      {
        name: "Color",
        options: ["Desert Ochre", "Charcoal Night", "Sand White"]
      }
    ],
    stockQuantity: 100,
    isDigital: false,
    shipsFrom: "Opuwo, Namibia",
    shippingClass: "Local",
    makerStory: "Designed by local artist Vekondja and printed by Namibian garment houses using 100% African cotton.",
    materials: ["100% Organic African Cotton", "Water-based Inks"],
    careInstructions: "Machine wash cold inside out. Tumble dry low or hang in shade. Do not iron directly on print.",
    tags: ["Apparel", "Cotton", "Graphic Tee"],
    rating: 4.9,
    reviewsCount: 31
  },
  {
    id: "prod-9",
    title: "Moro Kunene – Cultural Text Tee",
    slug: "moro-kunene-cultural-text-tee",
    category: "Apparel (T-shirts)",
    priceNad: 320,
    image: "https://picsum.photos/seed/tshirt2/600/600",
    gallery: [
      "https://picsum.photos/seed/tshirt2/600/600"
    ],
    shortDescription: "A minimalist typography t-shirt featuring the local Otjiherero greeting 'Moro Kunene'.",
    longDescription: "A stylish way to display local heritage. Screen-printed with the warm, daily Otjiherero phrase of respect 'Moro' (Hello/Welcome) on the chest, and 'Kunene Trails' in neat display lettering on the left sleeve. Made of breathable, pre-shrunk cotton for overland comfort.",
    variants: [
      {
        name: "Size",
        options: ["S", "M", "L", "XL"]
      },
      {
        name: "Color",
        options: ["Earthy Terracotta", "Olive Green", "Charcoal"]
      }
    ],
    stockQuantity: 80,
    isDigital: false,
    shipsFrom: "Opuwo, Namibia",
    shippingClass: "Local",
    makerStory: "Ethically sewn and screen-printed within Namibia as part of our direct Opuwo community integration effort.",
    materials: ["100% Combed Cotton"],
    careInstructions: "Wash with similar colors. Do not bleach. Warm iron.",
    tags: ["Apparel", "Slogan Tee", "Typography"],
    rating: 4.7,
    reviewsCount: 15
  },
  {
    id: "prod-10",
    title: "I Survived the Kunene Roads – Self-Drive Tee",
    slug: "i-survived-kunene-roads-tee",
    category: "Apparel (T-shirts)",
    priceNad: 340,
    image: "https://picsum.photos/seed/tshirt3/600/600",
    gallery: [
      "https://picsum.photos/seed/tshirt3/600/600"
    ],
    shortDescription: "The ultimate badge of honor for overlanders who have braved the corrugated tracks of Kaokoland.",
    longDescription: "A humorous, durable tribute to the adventure of Kaokoland driving. Screen-printed with a rugged 4x4 rig climbing Van Zyl's Pass alongside the bold caption 'I Survived the Kunene Roads - Namibia'. Constructed with double-stitched seams to withstand the rough camp washes.",
    variants: [
      {
        name: "Size",
        options: ["M", "L", "XL", "XXL", "3XL"]
      },
      {
        name: "Color",
        options: ["Desert Khaki", "Olive Green", "Sand"]
      }
    ],
    stockQuantity: 120,
    isDigital: false,
    shipsFrom: "Opuwo, Namibia",
    shippingClass: "Local",
    makerStory: "Created to celebrate the self-drive spirit, with 5% of proceeds funding gravel-road safety signage in the region.",
    materials: ["100% Ringspun Cotton", "Heavyweight 180gsm"],
    careInstructions: "Iron on reverse side. Normal machine wash cycles.",
    tags: ["Overlanding", "Self-Drive", "Apparel", "Best seller"],
    rating: 4.9,
    reviewsCount: 56
  },
  {
    id: "prod-11",
    title: "Kunene Traveller Pack – T-Shirt + Otjize + Bracelet",
    slug: "kunene-traveller-pack",
    category: "Gift Sets & Bundles",
    priceNad: 590,
    compareAtPriceNad: 680,
    image: "https://picsum.photos/seed/bundlepack/600/600",
    gallery: [
      "https://picsum.photos/seed/bundlepack/600/600",
      "https://picsum.photos/seed/tshirt1/600/600",
      "https://picsum.photos/seed/otjize100/600/600"
    ],
    shortDescription: "The ultimate Kaokoland collection: includes your choice of mountain graphic tee, 100g red ochre jar, and beaded bracelet.",
    longDescription: "A comprehensive souvenir pack celebrating everything Kunene. Save over 15% with this unified bundle, perfect as a commemorative souvenir of your self-drive travels or as a premium gift. Features the Horizon Unisex T-Shirt, a 100g Traditional Otjize paste, and the hand-braided leather bracelet.",
    variants: [
      {
        name: "T-Shirt Size",
        options: ["S", "M", "L", "XL", "XXL"]
      },
      {
        name: "T-Shirt Color",
        options: ["Desert Ochre", "Charcoal Night"]
      }
    ],
    stockQuantity: 12,
    isDigital: false,
    shipsFrom: "Opuwo, Kunene Region, Namibia",
    shippingClass: "International",
    makerStory: "A curated bundle highlighting our partnerships with weavers, potters, and local screen-printers.",
    materials: ["Organic Cotton", "Goat Leather", "Butterfat", "Red Ochre Paste"],
    careInstructions: "Refer to care labels on individual items inside the parcel.",
    tags: ["Bundle", "Gift idea", "Best seller", "Value pack"],
    rating: 5.0,
    reviewsCount: 9
  },
  {
    id: "prod-12",
    title: "Little Kunene Explorer – Kids’ T-Shirt",
    slug: "little-kunene-explorer-kids-tee",
    category: "Apparel (T-shirts)",
    priceNad: 260,
    image: "https://picsum.photos/seed/kidstshirt/600/600",
    gallery: [
      "https://picsum.photos/seed/kidstshirt/600/600"
    ],
    shortDescription: "A soft, pre-shrunk cotton tee for young overlanders, featuring a hand-drawn giraffe outline.",
    longDescription: "A lovely t-shirt for kids who love wild safaris. Screen-printed with a playful, hand-drawn outline of a desert giraffe under a mopane leaf, with the text 'Little Kunene Explorer' printed underneath in a soft, round font. Extremely gentle on sensitive skin.",
    variants: [
      {
        name: "Age / Size",
        options: ["2-3 Years", "4-5 Years", "6-8 Years", "9-11 Years"]
      },
      {
        name: "Color",
        options: ["Sunny Yellow", "Desert Sand", "Sky Blue"]
      }
    ],
    stockQuantity: 40,
    isDigital: false,
    shipsFrom: "Opuwo, Namibia",
    shippingClass: "Local",
    makerStory: "Locally screen-printed, supporting community youth workshops in northern Namibia.",
    materials: ["100% Ultra-Soft Combed Cotton", "Water-based Child-safe Inks"],
    careInstructions: "Wash warm inside out. Tumble dry warm.",
    tags: ["Kids", "Apparel", "Cotton"],
    rating: 4.8,
    reviewsCount: 14
  }
];

