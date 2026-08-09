export const AREAS = [
  {
    id: 'all',
    name: 'All Areas',
    shortName: 'All',
    color: '#8b5cf6',
    bgColor: 'rgba(139, 92, 246, 0.15)',
    description: 'Overview of the entire festival site and estate.'
  },
  {
    id: 'village-hall',
    name: 'Village Hall',
    shortName: 'Village Hall',
    color: '#3b82f6',
    bgColor: 'rgba(59, 130, 246, 0.15)',
    description: 'Secondary parking & outer venue entrance.',
    mapBounds: { x: 40, y: 50, width: 220, height: 160 }
  },
  {
    id: 'reception',
    name: 'Reception',
    shortName: 'Reception',
    color: '#06b6d4',
    bgColor: 'rgba(6, 182, 212, 0.15)',
    description: 'Main guest welcome, drop-off point & campervan access route.',
    mapBounds: { x: 40, y: 240, width: 250, height: 200 }
  },
  {
    id: 'field',
    name: 'The Field',
    shortName: 'Field',
    color: '#10b981',
    bgColor: 'rgba(16, 185, 129, 0.15)',
    description: 'Open festival field with fire pit, campervans, tractor shed & walking tour.',
    mapBounds: { x: 320, y: 50, width: 440, height: 240 }
  },
  {
    id: 'garden',
    name: 'The Garden',
    shortName: 'Garden',
    color: '#f59e0b',
    bgColor: 'rgba(245, 158, 11, 0.15)',
    description: 'Central hub connecting Field, Reception, Conservatory & House.',
    mapBounds: { x: 320, y: 320, width: 220, height: 220 }
  },
  {
    id: 'conservatory',
    name: 'Conservatory',
    shortName: 'Conservatory',
    color: '#ec4899',
    bgColor: 'rgba(236, 72, 153, 0.15)',
    description: 'Glasshouse lounge with restrooms and acoustic chill out space.',
    mapBounds: { x: 570, y: 320, width: 190, height: 140 }
  },
  {
    id: 'house',
    name: 'Main House',
    shortName: 'House',
    color: '#ef4444',
    bgColor: 'rgba(239, 68, 68, 0.15)',
    description: 'Main party house with kitchen refreshments and ground floor toilets.',
    mapBounds: { x: 570, y: 480, width: 190, height: 160 }
  }
];

export const CATEGORIES = [
  { id: 'all', label: 'All POIs', icon: 'Sparkles' },
  { id: 'amenity', label: 'Toilets & Facilities', icon: 'Bath' },
  { id: 'parking', label: 'Parking & Transit', icon: 'Car' },
  { id: 'entrance', label: 'Gates & Routes', icon: 'DoorOpen' },
  { id: 'chill', label: 'Chill & Social', icon: 'Flame' },
  { id: 'food', label: 'Food & Kitchen', icon: 'Utensils' },
  { id: 'tour', label: 'Tours & Highlights', icon: 'Compass' }
];

export const POINTS_OF_INTEREST = [
  // Village Hall
  {
    id: 'vh-entrance',
    areaId: 'village-hall',
    name: 'Village Hall Entrance',
    category: 'entrance',
    icon: 'DoorOpen',
    summary: 'Pedestrian and vehicle arrival point at the Village Hall.',
    description: 'Use this entrance if you parked in the Village Hall overflow lot. Quick 3-minute stroll down the lane to main Reception.',
    coords: { x: 100, y: 100 },
    tags: ['Arrival', 'Entrance', 'Walkway']
  },
  {
    id: 'vh-parking',
    areaId: 'village-hall',
    name: 'Village Hall Parking',
    category: 'parking',
    icon: 'Car',
    summary: 'Overflow guest car parking area.',
    description: 'Ample parking space suitable for day guests and overflow vehicles. Hard standing ground.',
    coords: { x: 180, y: 140 },
    tags: ['Parking', 'Cars', 'Overflow']
  },

  // Reception
  {
    id: 'rec-entrance',
    areaId: 'reception',
    name: 'Reception Main Entrance',
    category: 'entrance',
    icon: 'LogIn',
    summary: 'Primary welcome arch and check-in point.',
    description: 'Get your wristband, schedule sheet, and welcome drink here! Connects directly to the main path into the Garden.',
    coords: { x: 100, y: 300 },
    tags: ['Check-in', 'Welcome', 'Information']
  },
  {
    id: 'rec-dropoff',
    areaId: 'reception',
    name: 'Guest Drop-off Zone',
    category: 'parking',
    icon: 'Truck',
    summary: 'Taxis & temporary drop-off bay.',
    description: 'Dedicated 5-minute passenger drop-off and unloading area right in front of Reception.',
    coords: { x: 190, y: 280 },
    tags: ['Taxi', 'Unloading', 'Drop-off']
  },
  {
    id: 'rec-parking',
    areaId: 'reception',
    name: 'Reception Parking',
    category: 'parking',
    icon: 'Car',
    summary: 'Main guest car park adjacent to reception.',
    description: 'Primary parking lot close to the main house and garden entrances.',
    coords: { x: 120, y: 380 },
    tags: ['Main Parking', 'Cars']
  },
  {
    id: 'rec-camper-route',
    areaId: 'reception',
    name: 'Route to Campervan Parking',
    category: 'entrance',
    icon: 'Navigation',
    summary: 'Vehicle pathway directing campervans towards the back field.',
    description: 'Follow the wooden signposts along the perimeter track from Reception straight into the campervan field.',
    coords: { x: 230, y: 370 },
    tags: ['Campervan', 'Wayfinding', 'Path']
  },

  // Field
  {
    id: 'field-garden-gate',
    areaId: 'field',
    name: 'Garden & Field Gateway',
    category: 'entrance',
    icon: 'GitCommit',
    summary: 'Scenic archway connecting the formal Garden to the open Field.',
    description: 'Walk through the flower arch to step between the lively garden party and the open field attractions.',
    coords: { x: 350, y: 240 },
    tags: ['Passage', 'Gateway', 'Garden-Field']
  },
  {
    id: 'field-campervan',
    areaId: 'field',
    name: 'Campervan & RV Parking',
    category: 'parking',
    icon: 'Caravan',
    summary: 'Overnight camping & RV field area.',
    description: 'Spacious level grass pitch for campervans and overnight vans with sunset views across the countryside.',
    coords: { x: 420, y: 110 },
    tags: ['Campervan', 'Camping', 'Overnight']
  },
  {
    id: 'field-firepit',
    areaId: 'field',
    name: 'Festival Fire Pit',
    category: 'chill',
    icon: 'Flame',
    summary: 'Central campfire gathering spot for late-night music & marshmallows.',
    description: 'Log seating surrounding the large stone fire pit. Active from dusk till late. Blanket stack available nearby!',
    coords: { x: 550, y: 180 },
    tags: ['Bonfire', 'Music', 'Late Night', 'Social']
  },
  {
    id: 'field-tractor-shed',
    areaId: 'field',
    name: 'Tractor Shed Stage & Bar',
    category: 'chill',
    icon: 'Music',
    summary: 'Rustic wooden barn with rustic bar and DJ booth.',
    description: 'The undercover party hub! Features the main sound system, local craft kegs, and cozy straw bale seating.',
    coords: { x: 670, y: 120 },
    tags: ['Stage', 'Bar', 'Music', 'Rustic']
  },
  {
    id: 'field-walking-tour',
    areaId: 'field',
    name: 'Field Walking Tour Start',
    category: 'tour',
    icon: 'Compass',
    summary: 'Self-guided 15-minute nature & estate history trail.',
    description: 'Follow the marked interactive trail around the field boundary, ancient oak trees, and scenic lookout points.',
    coords: { x: 620, y: 230 },
    tags: ['Walk', 'Self-guided', 'Nature', 'Tour']
  },

  // Garden
  {
    id: 'garden-crossroads',
    areaId: 'garden',
    name: 'Central Garden Crossroads',
    category: 'entrance',
    icon: 'Compass',
    summary: 'Hub connecting Field, Reception, Conservatory, and House.',
    description: 'The beating heart of the festival! Beautiful flower borders, festoon lights overhead, and direct pathways to every key area.',
    coords: { x: 430, y: 410 },
    tags: ['Central Hub', 'Pathways', 'Festoon Lights']
  },

  // Conservatory
  {
    id: 'cons-house-door',
    areaId: 'conservatory',
    name: 'House-Conservatory Link',
    category: 'entrance',
    icon: 'DoorClosed',
    summary: 'Internal double doors connecting the House and Conservatory.',
    description: 'Seamless glass doorway between the main house kitchen corridor and the sunlit conservatory lounge.',
    coords: { x: 660, y: 440 },
    tags: ['Indoor Route', 'Door']
  },
  {
    id: 'cons-toilet',
    areaId: 'conservatory',
    name: 'Conservatory Restroom',
    category: 'amenity',
    icon: 'Bath',
    summary: 'Modern unisex toilet facility inside the Conservatory.',
    description: 'Fully accessible restroom with handwashing amenities, mirrors, and baby changing space.',
    coords: { x: 720, y: 350 },
    tags: ['Toilet', 'Restroom', 'Accessible']
  },
  {
    id: 'cons-chill-lounge',
    areaId: 'conservatory',
    name: 'Chill Out Lounge',
    category: 'chill',
    icon: 'Coffee',
    summary: 'Cozy indoor sofa lounge with ambient lighting & drinks station.',
    description: 'Quiet indoor retreat for relaxing, charging phones, ambient acoustic tunes, and catching up away from the main party sound.',
    coords: { x: 620, y: 360 },
    tags: ['Chill', 'Sofas', 'Phone Charging', 'Quiet Zone']
  },

  // House
  {
    id: 'house-entrances',
    areaId: 'house',
    name: 'Main House Entrances',
    category: 'entrance',
    icon: 'Home',
    summary: 'Patio doors opening to Garden and Reception hallway.',
    description: 'French doors leading from the garden lawn straight into the kitchen hall.',
    coords: { x: 610, y: 530 },
    tags: ['House Entrance', 'Patio']
  },
  {
    id: 'house-kitchen',
    areaId: 'house',
    name: 'Festival Kitchen & Refreshments',
    category: 'food',
    icon: 'Utensils',
    summary: 'Self-serve kitchen, tea/coffee bar & fresh snack station.',
    description: 'Help yourself to herbal teas, fresh coffee, water refills, ice buckets, and party snacks inside the house.',
    coords: { x: 670, y: 580 },
    tags: ['Kitchen', 'Food', 'Drinks', 'Water Refill']
  },
  {
    id: 'house-toilet',
    areaId: 'house',
    name: 'House Ground Floor Toilet',
    category: 'amenity',
    icon: 'Bath',
    summary: 'Ground floor hallway restroom.',
    description: 'Indoor toilet located right off the main hallway between the Kitchen and Reception door.',
    coords: { x: 730, y: 520 },
    tags: ['Toilet', 'Restroom', 'Indoor']
  }
];

export const CONNECTING_PATHS = [
  { from: 'vh-entrance', to: 'rec-entrance', label: 'Pedestrian Lane' },
  { from: 'rec-entrance', to: 'rec-parking', label: '' },
  { from: 'rec-dropoff', to: 'rec-entrance', label: '' },
  { from: 'rec-entrance', to: 'rec-camper-route', label: 'Camper Track' },
  { from: 'rec-camper-route', to: 'field-campervan', label: 'Perimeter Track' },
  { from: 'rec-entrance', to: 'garden-crossroads', label: 'Welcome Path' },
  { from: 'garden-crossroads', to: 'field-garden-gate', label: 'Field Arch' },
  { from: 'field-garden-gate', to: 'field-firepit', label: 'Grass Trail' },
  { from: 'field-firepit', to: 'field-tractor-shed', label: 'Barn Path' },
  { from: 'field-tractor-shed', to: 'field-walking-tour', label: 'Tour Path' },
  { from: 'field-walking-tour', to: 'field-campervan', label: 'Boundary Walk' },
  { from: 'garden-crossroads', to: 'cons-chill-lounge', label: 'Veranda Path' },
  { from: 'garden-crossroads', to: 'house-entrances', label: 'Lawn Walk' },
  { from: 'cons-chill-lounge', to: 'cons-toilet', label: '' },
  { from: 'cons-house-door', to: 'house-kitchen', label: 'Corridor' },
  { from: 'house-kitchen', to: 'house-toilet', label: '' }
];

export const WALKING_TOUR_STEPS = [
  {
    step: 1,
    title: 'Tour Start - Field Entrance Arch',
    poiId: 'field-walking-tour',
    text: 'Welcome to the Field Walking Tour! Stand at the wooden archway overlooking the wide expanse of grass.',
    tip: 'Notice the historic dry stone wall bordering the ancient oak trees on your left.'
  },
  {
    step: 2,
    title: 'Stop 2 - The Vintage Tractor Shed',
    poiId: 'field-tractor-shed',
    text: 'Walk towards the weathered timber barn. Originally built in the 1920s to house estate machinery, it now doubles as our acoustic stage and rustic bar.',
    tip: 'Check out the original timber beams overhead hung with festoon lights.'
  },
  {
    step: 3,
    title: 'Stop 3 - Campervan Lookout Point',
    poiId: 'field-campervan',
    text: 'Follow the mown path up to the northern elevation of the field. On a clear day, you can see 15 miles across the valley.',
    tip: 'The perfect spot to take sunset photos before heading to the fire pit!'
  },
  {
    step: 4,
    title: 'Stop 4 - The Evening Fire Pit',
    poiId: 'field-firepit',
    text: 'Circle back toward the center of the field to the stone fire pit. Grab a log seat and enjoy the campfire warmth.',
    tip: 'Marshmallow roasting sticks and fleece blankets are kept in the wooden chest beside the bench.'
  }
];
