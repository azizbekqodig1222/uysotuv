// ============================================================================
// HOME SPACE — LUXURY REAL ESTATE MARKETPLACE (UZBEKISTAN)
// 54 Verified Listings with Type-Matched Architectural Photography
// ============================================================================

// Verified Type-Specific Architectural Image Galleries (Strictly matched to category)
const PHOTO_BANKS = {
  Villa: [
    [
      "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80"
    ],
    [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80"
    ],
    [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80"
    ]
  ],
  Apartment: [
    [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80"
    ],
    [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80"
    ],
    [
      "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80"
    ]
  ],
  House: [
    [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585152220-90363fe7e115?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80"
    ],
    [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80"
    ],
    [
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600585153490-76fb20a32601?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1200&q=80"
    ]
  ],
  Office: [
    [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80"
    ],
    [
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=80"
    ],
    [
      "https://images.unsplash.com/photo-1568992687947-868a62a9f521?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1577412647305-991150c7d163?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=1200&q=80"
    ]
  ]
};

const AGENTS = [
  {
    name: "Timur Alimov",
    role: "Senior Managing Partner",
    phone: "+998 (90) 911-44-00",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80"
  },
  {
    name: "Madina Karimova",
    role: "Director of Private Villas",
    phone: "+998 (90) 922-77-11",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80"
  },
  {
    name: "Sardor Rakhimov",
    role: "Commercial & Diplomatic Advisor",
    phone: "+998 (93) 505-19-88",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80"
  }
];

// 54 Curated Properties Across Uzbekistan (Names strictly match Type & Image)
const RAW_LISTINGS = [
  // TASHKENT (26 Properties)
  { title: "Tashkent City Gardens Sky Penthouse", city: "Tashkent", district: "Shaykhontohur, Tashkent City", type: "Apartment", price: 14500000000, beds: 4, baths: 4, area: 310, lat: 41.3168, lng: 69.2485, featured: true },
  { title: "Mirabad Avenue Diplomatic Villa", city: "Tashkent", district: "Mirabad District", type: "Villa", price: 28900000000, beds: 6, baths: 7, area: 680, lat: 41.2952, lng: 69.2741, featured: true },
  { title: "Nest One Panoramic Tower Suite", city: "Tashkent", district: "Tashkent City IBC", type: "Apartment", price: 9800000000, beds: 3, baths: 3, area: 215, lat: 41.3182, lng: 69.2512, featured: true },
  { title: "Tashkent City Class-A Executive Floor", city: "Tashkent", district: "Tashkent City Financial Hub", type: "Office", price: 24500000000, beds: 0, baths: 4, area: 540, lat: 41.3155, lng: 69.2529, featured: true },
  { title: "Lunacharskiy Modernist Courtyard House", city: "Tashkent", district: "Mirzo-Ulugbek District", type: "House", price: 11200000000, beds: 5, baths: 4, area: 410, lat: 41.3341, lng: 69.3422, featured: false },
  { title: "Taras Shevchenko Boutique Office Loft", city: "Tashkent", district: "Mirabad Embassy Quarter", type: "Office", price: 8900000000, beds: 0, baths: 2, area: 240, lat: 41.3014, lng: 69.2788, featured: false },
  { title: "Nukus Residence Glass-Facade Villa", city: "Tashkent", district: "Yakkasaray District", type: "Villa", price: 22400000000, beds: 5, baths: 6, area: 590, lat: 41.2865, lng: 69.2614, featured: true },
  { title: "Darkhan Skyline Duplex Apartment", city: "Tashkent", district: "Mirzo-Ulugbek, Darkhan", type: "Apartment", price: 6400000000, beds: 3, baths: 2, area: 175, lat: 41.3248, lng: 69.3105, featured: false },
  { title: "kibray Botanical Modern Family House", city: "Tashkent", district: "Mirzo-Ulugbek, Botanika", type: "House", price: 9300000000, beds: 4, baths: 4, area: 365, lat: 41.3456, lng: 69.3211, featured: false },
  { title: "Amir Temur Avenue Corner Headquarters", city: "Tashkent", district: "Yunusabad District", type: "Office", price: 19200000000, beds: 0, baths: 3, area: 460, lat: 41.3289, lng: 69.2845, featured: false },
  { title: "Boulevard Parkview Luxury Apartment", city: "Tashkent", district: "Tashkent City Boulevard", type: "Apartment", price: 7850000000, beds: 3, baths: 3, area: 190, lat: 41.3139, lng: 69.2468, featured: false },
  { title: "Qorasuv Canal-Side Pool Villa", city: "Tashkent", district: "Mirzo-Ulugbek, Qorasuv", type: "Villa", price: 18700000000, beds: 5, baths: 5, area: 520, lat: 41.3390, lng: 69.3650, featured: false },
  { title: "Oybek Diplomatic Quarter Smart Apartment", city: "Tashkent", district: "Mirabad, Oybek Metro", type: "Apartment", price: 5200000000, beds: 2, baths: 2, area: 138, lat: 41.2974, lng: 69.2721, featured: false },
  { title: "Center-1 Architectural Limestone House", city: "Tashkent", district: "Mirzo-Ulugbek, C-1", type: "House", price: 13800000000, beds: 5, baths: 5, area: 440, lat: 41.3145, lng: 69.2932, featured: true },
  { title: "IT Park Innovation Tower Suite", city: "Tashkent", district: "Mirzo-Ulugbek, IT Park", type: "Office", price: 12600000000, beds: 0, baths: 3, area: 340, lat: 41.3408, lng: 69.3369, featured: false },
  { title: "Yunusabad Grand Estate Villa", city: "Tashkent", district: "Yunusabad 4th Quarter", type: "Villa", price: 21500000000, beds: 6, baths: 6, area: 610, lat: 41.3642, lng: 69.2891, featured: false },
  { title: "Seoul Mun Riverside Commercial Office", city: "Tashkent", district: "Chilanzar, Burijar Canal", type: "Office", price: 7900000000, beds: 0, baths: 2, area: 210, lat: 41.2981, lng: 69.2442, featured: false },
  { title: "Greenwich British-Style Town House", city: "Tashkent", district: "Mirabad, Yangi Zaman", type: "House", price: 6950000000, beds: 4, baths: 3, area: 285, lat: 41.2782, lng: 69.2895, featured: false },
  { title: "Infinity Residence Sky Loft Apartment", city: "Tashkent", district: "Yashnabad, Abdulla Qodiriy", type: "Apartment", price: 8400000000, beds: 3, baths: 3, area: 205, lat: 41.3161, lng: 69.3018, featured: false },
  { title: "Niyozbek Yuli Consulate Villa", city: "Tashkent", district: "Yunusabad, Minor", type: "Villa", price: 32500000000, beds: 7, baths: 8, area: 790, lat: 41.3264, lng: 69.2775, featured: true },
  { title: "Fidokor Modern Minimalist House", city: "Tashkent", district: "Mirabad, Fidokor", type: "House", price: 10400000000, beds: 4, baths: 4, area: 370, lat: 41.2933, lng: 69.2812, featured: false },
  { title: "Shota Rustaveli Executive Penthouse", city: "Tashkent", district: "Yakkasaray District", type: "Apartment", price: 7100000000, beds: 3, baths: 2, area: 182, lat: 41.2819, lng: 69.2544, featured: false },
  { title: "Trilliant Glass Atrium Corporate Office", city: "Tashkent", district: "Yunusabad, Amir Temur", type: "Office", price: 27800000000, beds: 0, baths: 4, area: 620, lat: 41.3204, lng: 69.2819, featured: true },
  { title: "Sebzar Modern Brick & Cedar House", city: "Tashkent", district: "Almazar District", type: "House", price: 5850000000, beds: 4, baths: 3, area: 295, lat: 41.3358, lng: 69.2471, featured: false },
  { title: "Magic City Park-Edge Residence Apartment", city: "Tashkent", district: "Chilanzar, Beshyogoch", type: "Apartment", price: 4950000000, beds: 2, baths: 2, area: 132, lat: 41.3045, lng: 69.2455, featured: false },
  { title: "Tashkent Golf & Lakefront Private Villa", city: "Tashkent", district: "Bektemir, Rohat Lake", type: "Villa", price: 26400000000, beds: 6, baths: 6, area: 650, lat: 41.2481, lng: 69.3542, featured: false },

  // SAMARKAND (10 Properties)
  { title: "Silk Road Samarkand Lagoon Villa", city: "Samarkand", district: "Rowing Canal Resort Zone", type: "Villa", price: 19800000000, beds: 5, baths: 6, area: 560, lat: 39.6624, lng: 67.0418, featured: true },
  { title: "Registan View Heritage Terrace Apartment", city: "Samarkand", district: "Registan Boulevard", type: "Apartment", price: 4600000000, beds: 3, baths: 2, area: 158, lat: 39.6548, lng: 66.9756, featured: false },
  { title: "University Boulevard Modern Travertine House", city: "Samarkand", district: "Universitetskiy Bulvar", type: "House", price: 8200000000, beds: 4, baths: 4, area: 350, lat: 39.6481, lng: 66.9589, featured: false },
  { title: "Samarkand Congress Plaza Executive Office", city: "Samarkand", district: "Silk Road Business District", type: "Office", price: 11400000000, beds: 0, baths: 3, area: 320, lat: 39.6641, lng: 67.0385, featured: false },
  { title: "Afrosiyob Hillside Infinity Pool Villa", city: "Samarkand", district: "Afrosiyob Hills", type: "Villa", price: 16900000000, beds: 5, baths: 5, area: 490, lat: 39.6712, lng: 66.9894, featured: true },
  { title: "Mirzo Ulugbek Park Luxury Apartment", city: "Samarkand", district: "Central Samarkand", type: "Apartment", price: 3450000000, beds: 2, baths: 2, area: 124, lat: 39.6515, lng: 66.9498, featured: false },
  { title: "Bagishamal Garden Courtyard House", city: "Samarkand", district: "Bagishamal District", type: "House", price: 6750000000, beds: 4, baths: 3, area: 310, lat: 39.6392, lng: 66.9381, featured: false },
  { title: "Rudaki Avenue Financial Center Office", city: "Samarkand", district: "Rudaki Commercial Corridor", type: "Office", price: 6200000000, beds: 0, baths: 2, area: 195, lat: 39.6602, lng: 66.9612, featured: false },
  { title: "Zarafshan Riverfront Contemporary Villa", city: "Samarkand", district: "North Samarkand", type: "Villa", price: 14800000000, beds: 4, baths: 5, area: 455, lat: 39.6895, lng: 66.9951, featured: false },
  { title: "Samarkand City Sky Residence Apartment", city: "Samarkand", district: "Gagarin Avenue", type: "Apartment", price: 3900000000, beds: 3, baths: 2, area: 142, lat: 39.6579, lng: 66.9355, featured: false },

  // BOSTANLIQ / CHIMGAN MOUNTAINS (8 Properties)
  { title: "Amirsoy Alpine Cedar & Glass Villa", city: "Bostanliq (Chimgan)", district: "Amirsoy Mountain Resort", type: "Villa", price: 24200000000, beds: 5, baths: 6, area: 540, lat: 41.4822, lng: 70.0511, featured: true },
  { title: "Charvak Reservoir Cliffside Pool Villa", city: "Bostanliq (Chimgan)", district: "Yusufkhona, Charvak", type: "Villa", price: 19500000000, beds: 5, baths: 5, area: 480, lat: 41.6185, lng: 70.0294, featured: true },
  { title: "Beldersay Ridge Modern Timber House", city: "Bostanliq (Chimgan)", district: "Beldersay Gorge", type: "House", price: 11800000000, beds: 4, baths: 4, area: 340, lat: 41.4915, lng: 70.0182, featured: false },
  { title: "Chimgan Panorama Chalet Apartment", city: "Bostanliq (Chimgan)", district: "Chimgan Peak Zone", type: "Apartment", price: 5400000000, beds: 2, baths: 2, area: 135, lat: 41.5294, lng: 70.0155, featured: false },
  { title: "Sijjak River Valley Stone & Glass Villa", city: "Bostanliq (Chimgan)", district: "Sijjak, Pskem River", type: "Villa", price: 16400000000, beds: 4, baths: 5, area: 460, lat: 41.6941, lng: 70.0882, featured: false },
  { title: "Khojikent Mountain Breeze Modern House", city: "Bostanliq (Chimgan)", district: "Khojikent", type: "House", price: 7600000000, beds: 3, baths: 3, area: 270, lat: 41.6122, lng: 69.9481, featured: false },
  { title: "Charvak Marina Waterfront Villa", city: "Bostanliq (Chimgan)", district: "Burchmulla Bay", type: "Villa", price: 21800000000, beds: 6, baths: 6, area: 585, lat: 41.6358, lng: 70.0684, featured: false },
  { title: "Chorvoq Oromgohi Terrace Apartment", city: "Bostanliq (Chimgan)", district: "Charvak South Shore", type: "Apartment", price: 4300000000, beds: 2, baths: 2, area: 118, lat: 41.6241, lng: 70.0145, featured: false },

  // BUKHARA (5 Properties)
  { title: "Lyabi-Hauz Royal Limestone Courtyard Villa", city: "Bukhara", district: "Historic Old City Edge", type: "Villa", price: 13500000000, beds: 5, baths: 5, area: 430, lat: 39.7732, lng: 64.4215, featured: true },
  { title: "Bukhara City Modern Atrium House", city: "Bukhara", district: "Ibn Sino Avenue", type: "House", price: 5900000000, beds: 4, baths: 3, area: 290, lat: 39.7645, lng: 64.4388, featured: false },
  { title: "Ark Citadel View Penthouse Apartment", city: "Bukhara", district: "Central Bukhara", type: "Apartment", price: 3250000000, beds: 3, baths: 2, area: 145, lat: 39.7781, lng: 64.4142, featured: false },
  { title: "Bukhara Silk Trade Center Executive Office", city: "Bukhara", district: "Mustaqillik Avenue", type: "Office", price: 5400000000, beds: 0, baths: 2, area: 210, lat: 39.7618, lng: 64.4295, featured: false },
  { title: "Samanid Parkside Contemporary House", city: "Bukhara", district: "Samanid Quarter", type: "House", price: 4850000000, beds: 3, baths: 3, area: 245, lat: 39.7745, lng: 64.4051, featured: false },

  // FERGANA (5 Properties)
  { title: "Al-Fergani Parkside Modern Villa", city: "Fergana", district: "Central Fergana", type: "Villa", price: 11900000000, beds: 5, baths: 5, area: 440, lat: 40.3865, lng: 71.7892, featured: false },
  { title: "Eco-City Fergana Panoramic Apartment", city: "Fergana", district: "Fergana Eco-City", type: "Apartment", price: 2850000000, beds: 3, baths: 2, area: 136, lat: 40.3982, lng: 71.8045, featured: false },
  { title: "Marghilon Avenue Contemporary Family House", city: "Fergana", district: "Sayilgoh District", type: "House", price: 5100000000, beds: 4, baths: 3, area: 280, lat: 40.3812, lng: 71.7765, featured: false },
  { title: "Fergana Valley Business Plaza Office", city: "Fergana", district: "Mustaqillik Street", type: "Office", price: 4750000000, beds: 0, baths: 2, area: 190, lat: 40.3849, lng: 71.7831, featured: false },
  { title: "Kirguli Garden Courtyard House", city: "Fergana", district: "Kirguli Residence Zone", type: "House", price: 4200000000, beds: 4, baths: 3, area: 260, lat: 40.4215, lng: 71.7924, featured: false }
];

const AMENITY_SETS = {
  Villa: ["Heated Infinity Pool", "Private Landscaped Garden", "Smart Home Automation", "Underground 4-Car Garage", "Finnish Sauna & Spa", "24/7 Armed Security"],
  Apartment: ["Floor-to-Ceiling Panoramic Glass", "24/7 Concierge Lobby", "Underground Parking", "Central VRF Climate Control", "Private Elevator Access", "Residents' Fitness Lounge"],
  House: ["Private Inner Courtyard", "Outdoor Summer Kitchen", "Solar Backup Power", "Covered 2-Car Carport", "Custom Italian Kitchen", "Gated Community"],
  Office: ["Class-A Fiber Connectivity", "Executive Boardroom", "Biometric Access Control", "Dedicated Server Room", "Panoramic City Views", "VIP Underground Parking"]
};

// Build full enriched dataset of 54 properties
const PROPERTIES = RAW_LISTINGS.map((item, idx) => {
  const bank = PHOTO_BANKS[item.type];
  const images = bank[idx % bank.length];
  const agent = AGENTS[idx % AGENTS.length];

  return {
    id: idx + 1,
    ...item,
    images,
    agent,
    amenities: AMENITY_SETS[item.type],
    description: `${item.title} represents benchmark ${item.type.toLowerCase()} architecture in ${item.district}, ${item.city}. Spanning ${item.area} m², this residence features bespoke natural stone finishes, acoustic triple-glazed facades, and seamless indoor-outdoor spatial flow tailored for discerning owners in Uzbekistan.`
  };
});

// ============================================================================
// APPLICATION STATE
// ============================================================================
const state = {
  filtered: [...PROPERTIES],
  favorites: JSON.parse(localStorage.getItem("homespace_uz_favs") || "[]"),
  viewMode: "all", // "all" | "saved"
  currentPage: 1,
  perPage: 9,
  activeCarouselIndex: 0,
  activeProperty: null
};

// Format numbers into clean Uzbek Soums (UZS)
function formatUZS(amount) {
  return new Intl.NumberFormat("en-US").format(amount) + " UZS";
}

function formatCompactUZS(amount) {
  if (amount >= 1e9) {
    return (amount / 1e9).toFixed(1).replace(/\.0$/, "") + "B UZS";
  }
  return formatUZS(amount);
}

// ============================================================================
// FILTERING, SORTING & RENDERING
// ============================================================================
function applyFilters() {
  const city = document.getElementById("cityFilter").value;
  const keyword = document.getElementById("locationInput").value.trim().toLowerCase();
  const type = document.getElementById("typeFilter").value;
  const minBeds = document.getElementById("bedroomFilter").value;
  const maxPrice = document.getElementById("priceFilter").value;
  const sortBy = document.getElementById("sortSelect").value;

  let list = PROPERTIES.filter((p) => {
    if (state.viewMode === "saved" && !state.favorites.includes(p.id)) return false;
    if (city !== "all" && p.city !== city) return false;
    if (type !== "all" && p.type !== type) return false;
    if (keyword && !`${p.title} ${p.city} ${p.district}`.toLowerCase().includes(keyword)) return false;
    if (minBeds !== "all") {
      const b = Number(minBeds);
      if (b === 0 && p.beds !== 0) return false;
      if (b > 0 && p.beds < b) return false;
    }
    if (maxPrice !== "all" && p.price > Number(maxPrice)) return false;
    return true;
  });

  if (sortBy === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sortBy === "price-desc") list.sort((a, b) => b.price - a.price);
  else if (sortBy === "area-desc") list.sort((a, b) => b.area - a.area);
  else list.sort((a, b) => Number(b.featured) - Number(a.featured));

  state.filtered = list;
  state.currentPage = 1;
  renderGrid();
  updateMapMarkers(list);
}

function renderGrid() {
  const grid = document.getElementById("propertiesGrid");
  const emptyState = document.getElementById("emptyState");
  const heading = document.getElementById("resultsHeading");

  const total = state.filtered.length;
  heading.textContent =
    state.viewMode === "saved"
      ? `Saved Portfolio (${total} ${total === 1 ? "Estate" : "Estates"})`
      : `Showing ${total} Luxury ${total === 1 ? "Property" : "Properties"}`;

  if (total === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    document.getElementById("paginationBar").innerHTML = "";
    lucide.createIcons();
    return;
  }

  emptyState.classList.add("hidden");
  const start = (state.currentPage - 1) * state.perPage;
  const pageItems = state.filtered.slice(start, start + state.perPage);

  grid.innerHTML = pageItems
    .map((p) => {
      const isFav = state.favorites.includes(p.id);
      const bedLabel = p.beds === 0 ? "Commercial" : `${p.beds} Beds`;

      return `
        <article class="property-card">
          <div class="card-media" onclick="openPropertyModal(${p.id})">
            <img src="${p.images[0]}" alt="${p.title}" loading="lazy" />
            <div class="card-badges">
              <span class="pill-type">${p.type}</span>
              ${p.featured ? `<span class="pill-featured">Featured</span>` : ""}
            </div>
            <button class="card-fav-btn ${isFav ? "active" : ""}" 
                    onclick="event.stopPropagation(); toggleFavorite(${p.id})"
                    aria-label="Save property">
              <i data-lucide="heart"></i>
            </button>
          </div>

          <div class="card-body">
            <div class="card-price">${formatUZS(p.price)}</div>
            <h3 class="card-title" onclick="openPropertyModal(${p.id})">${p.title}</h3>
            <div class="card-location">
              <i data-lucide="map-pin"></i>
              <span>${p.district}, ${p.city}</span>
            </div>

            <div class="card-specs">
              <span class="spec-item"><i data-lucide="bed-double"></i> ${bedLabel}</span>
              <span class="spec-item"><i data-lucide="bath"></i> ${p.baths} Baths</span>
              <span class="spec-item"><i data-lucide="maximize-2"></i> ${p.area} m²</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  renderPagination(total);
  lucide.createIcons();
}

function renderPagination(totalItems) {
  const bar = document.getElementById("paginationBar");
  const totalPages = Math.ceil(totalItems / state.perPage);
  if (totalPages <= 1) {
    bar.innerHTML = "";
    return;
  }

  let html = "";
  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="page-btn ${i === state.currentPage ? "active" : ""}" onclick="goToPage(${i})">${i}</button>`;
  }
  bar.innerHTML = html;
}

window.goToPage = function (page) {
  state.currentPage = page;
  renderGrid();
  document.getElementById("listingsSection").scrollIntoView({ behavior: "smooth" });
};

// ============================================================================
// FAVORITES SYSTEM
// ============================================================================
window.toggleFavorite = function (id) {
  const index = state.favorites.indexOf(id);
  if (index === -1) {
    state.favorites.push(id);
    showToast("Added to your Saved Portfolio");
  } else {
    state.favorites.splice(index, 1);
    showToast("Removed from Saved Portfolio");
  }

  localStorage.setItem("homespace_uz_favs", JSON.stringify(state.favorites));
  updateFavoriteBadges();
  renderGrid();
  renderFavoritesDrawer();
};

function updateFavoriteBadges() {
  const count = state.favorites.length;
  document.getElementById("favCountBadge").textContent = count;
  document.getElementById("savedTabCount").textContent = count;
  document.getElementById("drawerFavCount").textContent = count;
}

function renderFavoritesDrawer() {
  const container = document.getElementById("favoritesList");
  const savedProps = PROPERTIES.filter((p) => state.favorites.includes(p.id));

  if (savedProps.length === 0) {
    container.innerHTML = `<p style="color: var(--text-secondary); text-align:center; padding: 30px 0;">You have no saved residences yet. Tap the heart icon on any listing to curate your shortlist.</p>`;
    return;
  }

  container.innerHTML = savedProps
    .map(
      (p) => `
      <div class="saved-mini-card">
        <img src="${p.images[0]}" alt="${p.title}" />
        <div style="flex:1; min-width:0;">
          <h4 style="font-size:0.92rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.title}</h4>
          <div style="color:var(--gold-light); font-size:0.82rem; font-weight:700;">${formatCompactUZS(p.price)}</div>
          <div style="display:flex; gap:8px; margin-top:6px;">
            <button class="btn btn-gold-outline btn-sm" onclick="openPropertyModal(${p.id}); closeDrawer();">Inspect</button>
            <button class="btn btn-ghost btn-sm" onclick="toggleFavorite(${p.id})">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// ============================================================================
// PROPERTY DETAILS MODAL & CAROUSEL & AGENT CONTACT
// ============================================================================
window.openPropertyModal = function (id) {
  const prop = PROPERTIES.find((p) => p.id === id);
  if (!prop) return;

  state.activeProperty = prop;
  state.activeCarouselIndex = 0;

  const isFav = state.favorites.includes(prop.id);
  const modalContent = document.getElementById("modalContent");

  modalContent.innerHTML = `
    <div class="carousel-container">
      <img id="carouselMainImg" class="carousel-main-img" src="${prop.images[0]}" alt="${prop.title}" />
      <button class="carousel-nav carousel-prev" onclick="stepCarousel(-1)" aria-label="Previous image">
        <i data-lucide="chevron-left"></i>
      </button>
      <button class="carousel-nav carousel-next" onclick="stepCarousel(1)" aria-label="Next image">
        <i data-lucide="chevron-right"></i>
      </button>
    </div>

    <div class="carousel-thumbs">
      ${prop.images
        .map(
          (img, idx) => `
        <img src="${img}" alt="Gallery ${idx + 1}" 
             class="carousel-thumb ${idx === 0 ? "active" : ""}" 
             onclick="setCarouselSlide(${idx})" />
      `
        )
        .join("")}
    </div>

    <div class="detail-grid">
      <div>
        <div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
          <span class="pill-type">${prop.type}</span>
          <span style="color:var(--text-secondary); font-size:0.9rem;">${prop.district}, ${prop.city}</span>
        </div>
        <h2 style="font-family:var(--font-serif); font-size:1.85rem; margin-bottom:6px;">${prop.title}</h2>
        <div class="detail-price">${formatUZS(prop.price)}</div>

        <div class="card-specs" style="margin:18px 0; padding:14px 0; border-bottom:1px solid var(--border-subtle);">
          <span class="spec-item"><i data-lucide="bed-double"></i> ${prop.beds === 0 ? "Commercial Layout" : prop.beds + " Bedrooms"}</span>
          <span class="spec-item"><i data-lucide="bath"></i> ${prop.baths} Bathrooms</span>
          <span class="spec-item"><i data-lucide="maximize-2"></i> ${prop.area} m² Total Area</span>
        </div>

        <p style="color:var(--text-secondary); margin-bottom:18px;">${prop.description}</p>

        <h4 style="font-size:0.9rem; text-transform:uppercase; letter-spacing:0.08em; color:var(--gold-light);">Signature Features</h4>
        <div class="detail-amenities">
          ${prop.amenities.map((a) => `<span class="amenity-tag">${a}</span>`).join("")}
        </div>

        <button class="btn ${isFav ? "btn-gold" : "btn-gold-outline"}" onclick="toggleFavorite(${prop.id}); openPropertyModal(${prop.id});">
          <i data-lucide="heart"></i> ${isFav ? "Saved in Portfolio" : "Save to Portfolio"}
        </button>
      </div>

      <div class="agent-box">
        <div class="agent-header">
          <img src="${prop.agent.avatar}" alt="${prop.agent.name}" class="agent-avatar" />
          <div>
            <div style="font-size:0.72rem; color:var(--gold-primary); font-weight:700; letter-spacing:0.1em;">PRIVATE ADVISOR</div>
            <h4 style="font-size:1.05rem;">${prop.agent.name}</h4>
            <div style="font-size:0.82rem; color:var(--text-secondary);">${prop.agent.role}</div>
            <div style="font-size:0.84rem; color:var(--gold-light); margin-top:2px;">${prop.agent.phone}</div>
          </div>
        </div>

        <form class="agent-form" onsubmit="handleAgentInquiry(event)">
          <input type="text" required placeholder="Your Full Name" />
          <input type="tel" required placeholder="+998 (__) ___-__-__" />
          <textarea rows="3" required>Hello ${prop.agent.name}, I would like to arrange a private viewing for "${prop.title}" (${formatCompactUZS(prop.price)}).</textarea>
          <button type="submit" class="btn btn-gold" style="width:100%;">
            <i data-lucide="send"></i> Request Private Viewing
          </button>
        </form>
      </div>
    </div>
  `;

  document.getElementById("propertyModal").classList.remove("hidden");
  lucide.createIcons();
};

window.setCarouselSlide = function (index) {
  if (!state.activeProperty) return;
  const total = state.activeProperty.images.length;
  state.activeCarouselIndex = (index + total) % total;

  document.getElementById("carouselMainImg").src = state.activeProperty.images[state.activeCarouselIndex];
  document.querySelectorAll(".carousel-thumb").forEach((thumb, i) => {
    thumb.classList.toggle("active", i === state.activeCarouselIndex);
  });
};

window.stepCarousel = function (delta) {
  setCarouselSlide(state.activeCarouselIndex + delta);
};

window.handleAgentInquiry = function (e) {
  e.preventDefault();
  showToast(`Private viewing request sent to ${state.activeProperty.agent.name}. We will call you shortly.`);
  e.target.reset();
};

// ============================================================================
// INTERACTIVE LEAFLET MAP
// ============================================================================
let mapInstance = null;
let markersLayer = null;

function initMap() {
  mapInstance = L.map("luxuryMap", { scrollWheelZoom: false }).setView([41.3111, 69.2797], 6);

  L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    attribution: "&copy; OpenStreetMap &copy; CARTO",
    maxZoom: 19
  }).addTo(mapInstance);

  markersLayer = L.layerGroup().addTo(mapInstance);
  updateMapMarkers(PROPERTIES);
}

function updateMapMarkers(list) {
  if (!markersLayer) return;
  markersLayer.clearLayers();

  const goldIcon = L.divIcon({
    className: "custom-gold-pin",
    html: `<div style="width:16px;height:16px;background:#d4af37;border:2px solid #0a0c10;border-radius:50%;box-shadow:0 0 12px #d4af37;"></div>`,
    iconSize: [16, 16]
  });

  list.forEach((p) => {
    const marker = L.marker([p.lat, p.lng], { icon: goldIcon });
    marker.bindPopup(`
      <div class="map-popup-card">
        <img src="${p.images[0]}" alt="${p.title}" />
        <h4>${p.title}</h4>
        <div class="map-popup-price">${formatCompactUZS(p.price)}</div>
        <button class="btn btn-gold btn-sm" style="width:100%;" onclick="openPropertyModal(${p.id})">View Details</button>
      </div>
    `);
    markersLayer.addLayer(marker);
  });
}

// ============================================================================
// UTILITIES & EVENT LISTENERS
// ============================================================================
function showToast(msg) {
  const toast = document.getElementById("toastNotification");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.add("hidden"), 3200);
}

function closeDrawer() {
  document.getElementById("favoritesDrawer").classList.add("hidden");
}

function resetAllFilters() {
  document.getElementById("cityFilter").value = "all";
  document.getElementById("locationInput").value = "";
  document.getElementById("typeFilter").value = "all";
  document.getElementById("bedroomFilter").value = "all";
  document.getElementById("priceFilter").value = "all";
  document.getElementById("sortSelect").value = "featured";
  state.viewMode = "all";
  document.getElementById("showAllTab").classList.add("active");
  document.getElementById("showSavedTab").classList.remove("active");
  applyFilters();
}

document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();
  updateFavoriteBadges();
  initMap();
  applyFilters();

  // Navbar scroll effect
  window.addEventListener("scroll", () => {
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 40);
  });

  // Search & Filter triggers
  document.getElementById("applySearchBtn").addEventListener("click", () => {
    applyFilters();
    document.getElementById("listingsSection").scrollIntoView({ behavior: "smooth" });
  });

  ["cityFilter", "typeFilter", "bedroomFilter", "priceFilter", "sortSelect"].forEach((id) => {
    document.getElementById(id).addEventListener("change", applyFilters);
  });

  document.getElementById("locationInput").addEventListener("input", applyFilters);
  document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
  document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);

  // Top navigation category links
  document.querySelectorAll(".nav-link[data-filter-type]").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
      link.classList.add("active");
      document.getElementById("typeFilter").value = link.dataset.filterType;
      state.viewMode = "all";
      applyFilters();
    });
  });

  // Tabs: All vs Saved
  document.getElementById("showAllTab").addEventListener("click", () => {
    state.viewMode = "all";
    document.getElementById("showAllTab").classList.add("active");
    document.getElementById("showSavedTab").classList.remove("active");
    applyFilters();
  });

  document.getElementById("showSavedTab").addEventListener("click", () => {
    state.viewMode = "saved";
    document.getElementById("showSavedTab").classList.add("active");
    document.getElementById("showAllTab").classList.remove("active");
    applyFilters();
  });

  // Favorites Drawer
  document.getElementById("openFavoritesBtn").addEventListener("click", () => {
    renderFavoritesDrawer();
    document.getElementById("favoritesDrawer").classList.remove("hidden");
  });
  document.getElementById("closeDrawerBtn").addEventListener("click", closeDrawer);
  document.getElementById("favoritesDrawer").addEventListener("click", (e) => {
    if (e.target.id === "favoritesDrawer") closeDrawer();
  });

  // Modal Close
  document.getElementById("closeModalBtn").addEventListener("click", () => {
    document.getElementById("propertyModal").classList.add("hidden");
  });
  document.getElementById("propertyModal").addEventListener("click", (e) => {
    if (e.target.id === "propertyModal") {
      document.getElementById("propertyModal").classList.add("hidden");
    }
  });

  // Private Concierge quick modal open
  document.getElementById("navContactBtn").addEventListener("click", () => {
    openPropertyModal(1);
  });

  // Map City Fly-To buttons
  document.querySelectorAll("[data-fly]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [lat, lng, zoom] = btn.dataset.fly.split(",").map(Number);
      mapInstance.flyTo([lat, lng], zoom, { duration: 1.4 });
    });
  });
});