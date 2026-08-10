export const GUIDEBOOK_METADATA = {
  title: "Festival & Estate Guidebook",
  subtitle: "Interactive & Printable Guide to the House, Garden, Village Hall & Fields",
  eventDate: "Summer Festival & Gathering",
  welcomeMessage: "Welcome! This guidebook is designed to help you navigate our event space. Whether you are viewing this on your mobile device or reading a printed booklet, each page maps out a specific area with clear directions to all amenities and points of interest."
};

export const GUIDEBOOK_PAGES = [
  {
    id: "cover",
    pageNumber: 1,
    chapter: "Introduction",
    title: "Welcome & Festival Guide",
    subtitle: "Your complete guide to the venue, features, and amenities.",
    type: "cover",
    content: {
      heading: "Estate & Festival Guide",
      intro: "This booklet provides straightforward maps and details for all areas across our festival ground.",
      bulletPoints: [
        "📖 Digital & Physical Booklet: Every page in this digital guide matches our physical printed booklets.",
        "📍 Physical Signs: Look for laminated QR signs posted around the site to quickly open that exact feature on your phone.",
        "📶 Works Offline: Once loaded, this web guide will continue working even if mobile signal drops out."
      ]
    }
  },
  {
    id: "contents",
    pageNumber: 2,
    chapter: "Overview",
    title: "Table of Contents",
    subtitle: "Jump directly to any area map or feature page.",
    type: "toc"
  },
  {
    id: "map-master",
    pageNumber: 3,
    chapter: "Master Maps",
    title: "Master Estate Layout Map",
    subtitle: "Overview of all 6 main areas and interconnecting walking paths.",
    type: "map",
    areaId: "master",
    description: "The estate is divided into six main zones: Village Hall (overflow parking), Reception (arrival & drop-off), The Field (fire pit, barn stage & campervans), The Garden (central crossroads), Conservatory (chill lounge & restrooms), and Main House (kitchen & restrooms).",
    keyLocations: [
      { name: "Village Hall", pageId: "map-village-hall", text: "Secondary car park & outer arrival point (Page 4)" },
      { name: "Reception", pageId: "map-reception", text: "Main entrance, welcome desk & campervan access route (Page 5)" },
      { name: "The Field", pageId: "map-field", text: "Outdoor festival field, fire pit, barn stage & walking tour (Page 6)" },
      { name: "The Garden", pageId: "map-garden", text: "Central lawn and crossroads connecting all areas (Page 7)" },
      { name: "Conservatory", pageId: "map-conservatory", text: "Glass lounge & accessible indoor restrooms (Page 8)" },
      { name: "Main House", pageId: "map-house", text: "Self-serve kitchen refreshments & ground floor toilet (Page 9)" }
    ]
  },
  {
    id: "map-village-hall",
    pageNumber: 4,
    chapter: "Area Maps",
    title: "Village Hall & Overflow Parking",
    subtitle: "Secondary arrival point and overflow car park.",
    type: "map",
    areaId: "village-hall",
    description: "Located a short 3-minute walk down the lane from the main reception gates. Ideal for day guest parking and overflow vehicles.",
    poiItems: [
      { name: "Village Hall Entrance", desc: "Pedestrian walkway leading along the quiet lane directly to main Reception." },
      { name: "Parking Area", desc: "Hard standing car park for overflow day vehicles." }
    ],
    printableSignHint: "Printable sign available for posting at the Village Hall gate."
  },
  {
    id: "map-reception",
    pageNumber: 5,
    chapter: "Area Maps",
    title: "Reception & Arrival Hub",
    subtitle: "Welcome arch, drop-off bay, main car park, and campervan route.",
    type: "map",
    areaId: "reception",
    description: "The primary entry hub for all guests arriving by car or taxi. Receive your welcome wristband and event schedule here.",
    poiItems: [
      { name: "Reception Entrance", desc: "Main welcome arch and check-in desk." },
      { name: "Drop-off Zone", desc: "Dedicated 5-minute passenger drop-off bay." },
      { name: "Main Car Park", desc: "Primary parking area closest to the house & garden." },
      { name: "Route to Campervan Parking", desc: "Perimeter grass track leading campervans around to the back field." }
    ]
  },
  {
    id: "map-field",
    pageNumber: 6,
    chapter: "Area Maps",
    title: "The Field & Attractions",
    subtitle: "Open festival field featuring the fire pit, tractor shed stage, campervan park, and walking trail.",
    type: "map",
    areaId: "field",
    description: "The central outdoor activity zone for evening campfires, live music performances, campervan camping, and nature walks.",
    poiItems: [
      { name: "Garden & Field Gateway", desc: "Wooden archway connecting the formal Garden to the open Field." },
      { name: "Campervan & RV Parking", desc: "Spacious grass pitch for overnight campervans with valley views." },
      { name: "Festival Fire Pit", desc: "Campfire seating for evening songs and marshmallows (See Page 10).", spotlightPageId: "poi-firepit" },
      { name: "Tractor Shed Stage & Bar", desc: "Rustic barn stage with sound system & bar (See Page 11).", spotlightPageId: "poi-tractor-shed" },
      { name: "Field Walking Tour", desc: "Self-guided 15-minute nature trail (See Page 12).", spotlightPageId: "poi-walking-tour" }
    ]
  },
  {
    id: "map-garden",
    pageNumber: 7,
    chapter: "Area Maps",
    title: "The Garden & Lawn",
    subtitle: "Central crossroads hub with floral borders and festoon lights.",
    type: "map",
    areaId: "garden",
    description: "The central landscape connecting all four corners of the estate. Easy level paths connect directly to the Field, Reception, Conservatory, and House.",
    poiItems: [
      { name: "Central Garden Crossroads", desc: "Overhead festoon light hub connecting pathways in four directions." },
      { name: "Lawn Seating", desc: "Deck chairs and picnic blankets available on the lawn." }
    ]
  },
  {
    id: "map-conservatory",
    pageNumber: 8,
    chapter: "Area Maps",
    title: "Conservatory & Restrooms",
    subtitle: "Glass lounge retreat with accessible indoor restrooms.",
    type: "map",
    areaId: "conservatory",
    description: "A tranquil sunlit glasshouse lounge for relaxing away from the main music, equipped with sofas, phone charging, and restrooms.",
    poiItems: [
      { name: "Conservatory Restroom", desc: "Fully accessible unisex toilet with baby changing facilities (See Page 14).", spotlightPageId: "poi-restrooms" },
      { name: "Chill Out Lounge", desc: "Comfortable sofas, ambient lighting, and phone charging power strips." },
      { name: "House-Conservatory Doorway", desc: "Direct interior corridor leading into the Main House kitchen." }
    ]
  },
  {
    id: "map-house",
    pageNumber: 9,
    chapter: "Area Maps",
    title: "Main House & Kitchen",
    subtitle: "Kitchen refreshments, tea/coffee bar, and ground floor toilet.",
    type: "map",
    areaId: "house",
    description: "The ground floor of the house is open to guests for drinks, snacks, ice refills, and indoor restroom access.",
    poiItems: [
      { name: "Festival Kitchen", desc: "Self-serve herbal teas, fresh coffee, water refills, and party snacks (See Page 13).", spotlightPageId: "poi-kitchen" },
      { name: "House Ground Floor Toilet", desc: "Indoor restroom located off the main entrance hallway (See Page 14).", spotlightPageId: "poi-restrooms" },
      { name: "Patio Entrances", desc: "French doors opening onto the Garden lawn and Reception walkway." }
    ]
  },
  {
    id: "poi-firepit",
    pageNumber: 10,
    chapter: "Feature Placard",
    title: "Spotlight: Festival Fire Pit",
    subtitle: "Evening campfire gathering spot in the Field.",
    type: "placard",
    featureData: {
      signTitle: "🔥 FESTIVAL FIRE PIT",
      location: "The Field (Page 6)",
      summary: "Campfire gathering, late-night acoustic music, and marshmallow roasting.",
      details: [
        "🪵 Lighting Time: Active every evening from dusk until late.",
        "🍫 Snacks: Marshmallow roasting sticks and chocolate biscuits are kept in the wooden storage bench.",
        "🧣 Comfort: Stack of warm fleece blankets available beside the benches.",
        "⚠️ Safety Note: Please keep children supervised near open flames."
      ],
      qrCodeUrl: "https://mhutchinson.github.io/festival-pwa/#poi-firepit"
    }
  },
  {
    id: "poi-tractor-shed",
    pageNumber: 11,
    chapter: "Feature Placard",
    title: "Spotlight: Tractor Shed Stage & Bar",
    subtitle: "Rustic barn stage and drinks service area in the Field.",
    type: "placard",
    featureData: {
      signTitle: "🚜 TRACTOR SHED STAGE & BAR",
      location: "The Field (Page 6)",
      summary: "Undercover party hub featuring live music, DJ sets, and craft keg drinks.",
      details: [
        "🎶 Music: Live acoustic sets during the afternoon, DJ performances in the evening.",
        "🍺 Drinks: Craft beers, local ciders, soft drinks, and ice buckets.",
        "🛋️ Seating: Hay bales and undercover wooden tables available inside the barn."
      ],
      qrCodeUrl: "https://mhutchinson.github.io/festival-pwa/#poi-tractor-shed"
    }
  },
  {
    id: "poi-walking-tour",
    pageNumber: 12,
    chapter: "Feature Placard",
    title: "Spotlight: Field Walking Tour",
    subtitle: "15-minute self-guided nature & history walk around the field.",
    type: "placard",
    featureData: {
      signTitle: "🧭 FIELD WALKING TOUR",
      location: "Starts at Field Archway (Page 6)",
      summary: "A gentle 15-minute trail detailing the estate history and scenic views.",
      details: [
        "1️⃣ Stop 1 - Field Archway: View the historic dry stone wall and ancient oak tree canopy.",
        "2️⃣ Stop 2 - Tractor Shed Barn: 1920s timber farming structure now preserved for music events.",
        "3️⃣ Stop 3 - Campervan Hill Lookout: Highest elevation with 15-mile countryside sunset views.",
        "4️⃣ Stop 4 - Campfire Circle: Return to the fire pit for rest and refreshments."
      ],
      qrCodeUrl: "https://mhutchinson.github.io/festival-pwa/#poi-walking-tour"
    }
  },
  {
    id: "poi-kitchen",
    pageNumber: 13,
    chapter: "Feature Placard",
    title: "Spotlight: Festival Kitchen",
    subtitle: "Self-serve refreshments inside the Main House.",
    type: "placard",
    featureData: {
      signTitle: "☕ FESTIVAL KITCHEN & REFRESHMENTS",
      location: "Main House Ground Floor (Page 9)",
      summary: "Complimentary self-serve hot drinks, drinking water refills, and party snacks.",
      details: [
        "🫖 Hot Drinks: Selection of teas, freshly brewed coffee, and hot chocolate.",
        "💧 Water Refill: Filtered cold tap water for refilling bottles.",
        "🧊 Ice & Mixers: Ice buckets and mixer drinks stored in the main kitchen fridge.",
        "🗑️ Recycling: Please use the labeled bins for compost, glass, and recycling."
      ],
      qrCodeUrl: "https://mhutchinson.github.io/festival-pwa/#poi-kitchen"
    }
  },
  {
    id: "poi-restrooms",
    pageNumber: 14,
    chapter: "Feature Placard",
    title: "Spotlight: Estate Restrooms & Facilities",
    subtitle: "Guide to all toilet locations across the house and grounds.",
    type: "placard",
    featureData: {
      signTitle: "🚻 RESTROOMS & FACILITIES GUIDE",
      location: "Conservatory (Page 8) & Main House (Page 9)",
      summary: "Clean, well-stocked restrooms available inside both main buildings.",
      details: [
        "♿ Conservatory Restroom (Page 8): Accessible unisex bathroom with wide door entry, baby changing table, and handwashing station.",
        "🏠 Main House Toilet (Page 9): Ground floor hallway restroom located near the kitchen entrance.",
        "🧼 Amenities: Soap, paper towels, and extra hygiene supplies stocked under the sink."
      ],
      qrCodeUrl: "https://mhutchinson.github.io/festival-pwa/#poi-restrooms"
    }
  }
];
