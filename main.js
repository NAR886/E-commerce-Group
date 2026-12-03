/**
 * ============================================================================
 * KALoop (UMSKAL EcoMart) — Core Application & Hybrid AI Suite (main.js)
 * Campus: Universiti Malaysia Sabah Kampus Antarabangsa Labuan (UMSKAL)
 *         Jalan Sungai Pagar, 87000 Wilayah Persekutuan Labuan
 * Course: IE12103 E-Commerce (Sem 1 2026/2027) | FCI UMSKAL
 * Instructor: Dr Dinna M.N.
 *
 * MODULE ARCHITECTURE (Designed for Step 5 Code Understanding & Viva Defense):
 *   Module 1: UMSKAL Catalog Dataset (FCI HC12/13, FKAL HE19–23, Hostels & Sungai Pagar)
 *   Module 2: Reactive Application State & localStorage Persistence
 *   Module 3: Natural-Language Search Parser, Filtering & Catalog Renderer
 *   Module 4: Step 4 AI Capability #1 — UMSKAL Programme Smart AI Recommender
 *   Module 5: Shopping Cart, Carbon Offset Calculator, Promo Engine & Checkout
 *   Module 6: Peer-to-Peer UMSKAL Seller Listing Handler
 *   Module 7: Step 4 AI Capability #2 — UMSKAL EcoBot Hybrid AI Concierge
 *   Module 8: DOM Event Listeners & Bootstrap
 *   Module 9: 60fps Multi-Depth Parallax, 3D Tilt & Scroll-Reveal Engine
 *   Module 10: Live UMSKAL Storefront Atmosphere, Counters & Cursor Spotlight
 *   Module 11: Continuous Scroll-Morphing UMSKAL / Sungai Pagar Biome Engine
 * ============================================================================
 */

'use strict';

/* ============================================================================
   MODULE 1: 100% UMSKAL PRODUCT CATALOG + STUDIO VECTOR PRODUCT RENDERS
   ============================================================================ */
const INITIAL_PRODUCTS = [
  {
    id: 'umskal-01',
    title: 'E-Commerce and Enterprise Systems Reference Pack (IE12103 HC13)',
    category: 'fci',
    categoryLabel: 'FCI Tech and Multimedia',
    price: 38,
    originalPrice: 115,
    co2Saved: 4.2,
    condition: 'Pre-Loved',
    conditionNote: 'Like New (9.5/10), Zero Highlighter Marks',
    sellerName: 'Hafizuddin R. (BI22160084, HC13)',
    sellerType: 'UMSKAL Student Seller',
    hub: 'Menara UMSKAL Lobby EcoLocker',
    rating: 4.9,
    reviews: 28,
    artType: 'books',
    faculties: ['hc13', 'hc12', 'fkal_isl', 'hostel'],
    goals: ['semester'],
    sdgs: ['SDG 12', 'SDG 4'],
    tags: ['fci', 'hc13', 'ie12103', 'textbook', 'book', 'coding', 'software', 'ecommerce', 'study'],
    description:
      'Complete 2 book reference bundle covering digital e-commerce architecture, UI and UX design systems, and business computing for FCI UMSKAL HC13 coursework.'
  },
  {
    id: 'umskal-02',
    title: 'Wacom Intuos Pen Tablet with Extra Nibs (Tested for HC12 Multimedia)',
    category: 'fci',
    categoryLabel: 'FCI Tech and Multimedia',
    price: 68,
    originalPrice: 165,
    co2Saved: 6.8,
    condition: 'Pre-Loved',
    conditionNote: '100% Pressure Tested, USB Cable and Nib Kit Included',
    sellerName: 'Alicia Liew (BI22160192, HC12)',
    sellerType: 'UMSKAL Student Seller',
    hub: 'Menara UMSKAL Lobby EcoLocker',
    rating: 5.0,
    reviews: 19,
    artType: 'tablet',
    faculties: ['hc12', 'hc13'],
    goals: ['semester'],
    sdgs: ['SDG 12', 'SDG 9', 'SDG 13'],
    tags: ['fci', 'hc12', 'multimedia', 'wacom', 'tablet', 'drawing', 'design', 'graphics', 'tech'],
    description:
      '4096 level pressure sensitive graphics tablet rehomed by a graduating FCI HC12 Multimedia Technology senior, saving a full week of Labuan courier wait time.'
  },
  {
    id: 'umskal-03',
    title: 'Ergonomic Foldable Aluminum Laptop Stand and USB C Hub',
    category: 'fci',
    categoryLabel: 'FCI Tech and Multimedia',
    price: 42,
    originalPrice: 95,
    co2Saved: 5.1,
    condition: 'Pre-Loved',
    conditionNote: '9/10 Condition, Anodized Recycled Aluminum',
    sellerName: 'Danial Hakim (BI23160045, HC13)',
    sellerType: 'UMSKAL Student Seller',
    hub: 'Perpustakaan UMSKAL Foyer',
    rating: 4.8,
    reviews: 24,
    artType: 'laptopstand',
    faculties: ['hc13', 'hc12', 'fkal_fin', 'fkal_isl', 'hostel', 'staff'],
    goals: ['semester', 'hostel'],
    sdgs: ['SDG 12', 'SDG 3'],
    tags: ['fci', 'hc12', 'hc13', 'fkal', 'laptop', 'stand', 'usb', 'hub', 'ergonomic', 'tech', 'desk'],
    description:
      '6 level height adjustable aluminum stand paired with an HDMI and USB 3.0 Type C hub for Podium, Dewan Utama presentations, and Perpustakaan UMSKAL study sessions.'
  },
  {
    id: 'umskal-04',
    title: 'Casio fx 570EX ClassWiz Scientific and Statistical Calculator',
    category: 'fkal',
    categoryLabel: 'FKAL Finance and Pitching',
    price: 46,
    originalPrice: 105,
    co2Saved: 3.4,
    condition: 'Pre-Loved',
    conditionNote: 'Authentic Hologram, Exam Compliant for FKAL and FCI',
    sellerName: 'Siti Nurhaliza M. (BG22110311, HE19)',
    sellerType: 'UMSKAL Student Seller',
    hub: 'Perpustakaan UMSKAL Foyer',
    rating: 4.9,
    reviews: 34,
    artType: 'calculator',
    faculties: ['fkal_fin', 'fkal_isl', 'hc13', 'hc12', 'hostel'],
    goals: ['semester'],
    sdgs: ['SDG 12', 'SDG 4'],
    tags: ['fkal', 'he19', 'he20', 'he21', 'he22', 'he23', 'calculator', 'casio', 'finance', 'statistics', 'exam'],
    description:
      'Official UMSKAL examination approved calculator essential for FKAL Quantitative Finance, Econometrics (HE23), and FCI Discrete Mathematics.'
  },
  {
    id: 'umskal-05',
    title: 'KK Beta Rechargeable 3 Tone LED Eye Care Study Desk Lamp',
    category: 'dorm',
    categoryLabel: 'KK Alpha, Beta and Mutiara',
    price: 24,
    originalPrice: 59,
    co2Saved: 3.9,
    condition: 'Pre-Loved',
    conditionNote: '9.5/10, 4000mAh USB C Battery Backup',
    sellerName: 'Kelvin Liew (BI23160067, KK Beta)',
    sellerType: 'UMSKAL Student Seller',
    hub: 'Kolej Kediaman Alpha & Beta Hub',
    rating: 4.8,
    reviews: 21,
    artType: 'lamp',
    faculties: ['hostel', 'hc13', 'hc12', 'fkal_fin', 'fkal_isl'],
    goals: ['hostel', 'semester'],
    sdgs: ['SDG 12', 'SDG 7'],
    tags: ['lamp', 'led', 'hostel', 'dorm', 'alpha', 'beta', 'mutiara', 'light', 'study', 'desk'],
    description:
      'Flicker free warm, neutral, and cool LED desk lamp with touch dimmer and rechargeable battery, ideal for late night revision at Kolej Kediaman Alpha, Beta, or Mutiara.'
  },
  {
    id: 'umskal-06',
    title: 'KK Alpha Hostel Safe 1.2L Non Stick Multi Cooker and Steamer (SIRIM)',
    category: 'dorm',
    categoryLabel: 'KK Alpha, Beta and Mutiara',
    price: 39,
    originalPrice: 88,
    co2Saved: 8.5,
    condition: 'Pre-Loved',
    conditionNote: 'Sanitized, Low Wattage 450W SIRIM Certified',
    sellerName: 'Farah Nabila (BG22110150, KK Alpha)',
    sellerType: 'UMSKAL Student Seller',
    hub: 'Kolej Kediaman Alpha & Beta Hub',
    rating: 4.7,
    reviews: 31,
    artType: 'cooker',
    faculties: ['hostel', 'fkal_fin', 'fkal_isl', 'hc13', 'hc12'],
    goals: ['hostel', 'zerowaste'],
    sdgs: ['SDG 12', 'SDG 2'],
    tags: ['cooker', 'kettle', 'pot', 'hostel', 'dorm', 'alpha', 'beta', 'mutiara', 'cooking'],
    description:
      'Low wattage 450W dual heat multi cooker for quick dorm meals while cutting down single use takeaway containers across UMSKAL residential blocks.'
  },
  {
    id: 'umskal-07',
    title: 'KK Mutiara Foldable Bamboo Study Table with Mesh Lumbar Cushion',
    category: 'dorm',
    categoryLabel: 'KK Alpha, Beta and Mutiara',
    price: 32,
    originalPrice: 75,
    co2Saved: 6.2,
    condition: 'Pre-Loved',
    conditionNote: 'Sturdy Frame, Cup and Tablet Slot Included',
    sellerName: 'Mohd Syafiq (BG22110209, KK Mutiara)',
    sellerType: 'UMSKAL Student Seller',
    hub: 'Kolej Kediaman Mutiara & Anjung Siswa',
    rating: 4.8,
    reviews: 17,
    artType: 'table',
    faculties: ['hostel', 'hc13', 'hc12', 'fkal_fin', 'fkal_isl'],
    goals: ['hostel'],
    sdgs: ['SDG 12', 'SDG 11'],
    tags: ['table', 'desk', 'cushion', 'hostel', 'dorm', 'mutiara', 'alpha', 'beta', 'foldable', 'study'],
    description:
      'Space saving foldable bamboo bed and floor desk bundled with a breathable ergonomic backrest cushion, rehomed from Kolej Kediaman Mutiara.'
  },
  {
    id: 'umskal-08',
    title: 'UMSKAL EcoCampus Vacuum Insulated Tumbler 750ml (Navy and Gold)',
    category: 'zerowaste',
    categoryLabel: 'Anjung Siswa Zero Waste',
    price: 29,
    originalPrice: 45,
    co2Saved: 12.4,
    condition: 'New Eco-Product',
    conditionNote: 'Brand New, Food Grade 304 Recycled Steel',
    sellerName: 'UMSKAL Anjung Siswa Co-op',
    sellerType: 'UMSKAL Anjung Siswa Co-op',
    hub: 'Kolej Kediaman Mutiara & Anjung Siswa',
    rating: 5.0,
    reviews: 64,
    artType: 'tumbler',
    faculties: ['hostel', 'hc13', 'hc12', 'fkal_fin', 'fkal_isl', 'staff'],
    goals: ['zerowaste', 'hostel', 'semester'],
    sdgs: ['SDG 12', 'SDG 13', 'SDG 14'],
    tags: ['tumbler', 'bottle', 'flask', 'umskal', 'anjung siswa', 'zero waste', 'plastic free', 'drink'],
    description:
      'Official UMSKAL 24 hour cold insulated tumbler designed for Labuan’s coastal heat. Replaces over 150 single use plastic cups per year at Anjung Siswa and hostel cafes.'
  },
  {
    id: 'umskal-09',
    title: 'Collapsible Silicone Zero Tapau Lunchbox with Wheat Straw Cutlery',
    category: 'zerowaste',
    categoryLabel: 'Anjung Siswa Zero Waste',
    price: 22,
    originalPrice: 38,
    co2Saved: 9.6,
    condition: 'New Eco-Product',
    conditionNote: 'Brand New, BPA Free Microwave Safe',
    sellerName: 'UMSKAL Anjung Siswa Co-op',
    sellerType: 'UMSKAL Anjung Siswa Co-op',
    hub: 'Kolej Kediaman Alpha & Beta Hub',
    rating: 4.9,
    reviews: 47,
    artType: 'lunchbox',
    faculties: ['hostel', 'hc13', 'hc12', 'fkal_fin', 'fkal_isl'],
    goals: ['zerowaste', 'hostel'],
    sdgs: ['SDG 12', 'SDG 11', 'SDG 13'],
    tags: ['tapau', 'dabao', 'lunchbox', 'container', 'cutlery', 'zero waste', 'plastic free', 'anjung siswa'],
    description:
      'Folds flat to 3cm in your lecture bag. Eliminates polystyrene and plastic tapau bags at Kafe KK Alpha, KK Beta, KK Mutiara, and Anjung Siswa.'
  },
  {
    id: 'umskal-10',
    title: 'UMSKAL Coastal 10,000mAh Solar Assist Recycled Powerbank',
    category: 'zerowaste',
    categoryLabel: 'Anjung Siswa Zero Waste',
    price: 64,
    originalPrice: 112,
    co2Saved: 7.3,
    condition: 'New Eco-Product',
    conditionNote: 'Brand New, Recycled ABS Shell with Dual Fast Charge',
    sellerName: 'UMSKAL Anjung Siswa Co-op',
    sellerType: 'UMSKAL Anjung Siswa Co-op',
    hub: 'Menara UMSKAL Lobby EcoLocker',
    rating: 4.8,
    reviews: 22,
    artType: 'solar',
    faculties: ['hc12', 'hc13', 'fkal_fin', 'staff'],
    goals: ['zerowaste', 'semester'],
    sdgs: ['SDG 7', 'SDG 12', 'SDG 13'],
    tags: ['solar', 'powerbank', 'charger', 'battery', 'sungai pagar', 'tech', 'zero waste'],
    description:
      'Post consumer recycled shell with monocrystalline solar trickle charging, handy for full day classes across Podium, Menara UMSKAL, and Sungai Pagar outdoor events.'
  },
  {
    id: 'umskal-11',
    title: 'Executive Corporate Pitching and Viva Blazer (Unisex M and L, Navy)',
    category: 'fkal',
    categoryLabel: 'FKAL Finance and Pitching',
    price: 35,
    originalPrice: 98,
    co2Saved: 5.7,
    condition: 'Pre-Loved',
    conditionNote: 'Dry Cleaned and Steam Pressed, Zero Wear Marks',
    sellerName: 'Azri Syahmi (BG22110098, HE20)',
    sellerType: 'UMSKAL Student Seller',
    hub: 'Dewan Utama (DU) & Podium Atrium',
    rating: 4.9,
    reviews: 39,
    artType: 'blazer',
    faculties: ['fkal_fin', 'fkal_isl', 'hc13', 'hc12', 'hostel'],
    goals: ['semester'],
    sdgs: ['SDG 12', 'SDG 8'],
    tags: ['blazer', 'coat', 'suit', 'formal', 'viva', 'presentation', 'fkal', 'he19', 'he20', 'hc13', 'dewan utama'],
    description:
      'Tailored navy presentation blazer essential for FKAL Offshore Banking case competitions, IE12103 Oral Viva defenses, and Dewan Utama formal ceremonies.'
  },
  {
    id: 'umskal-12',
    title: 'International Finance, Banking and Islamic Finance Pack (HE19 to HE21)',
    category: 'fkal',
    categoryLabel: 'FKAL Finance and Pitching',
    price: 28,
    originalPrice: 78,
    co2Saved: 3.8,
    condition: 'Pre-Loved',
    conditionNote: 'Includes Past Year Tutorial Solutions and Recycled Pad',
    sellerName: 'FKAL Dean’s List Study Circle',
    sellerType: 'UMSKAL Student Seller',
    hub: 'Perpustakaan UMSKAL Foyer',
    rating: 4.9,
    reviews: 26,
    artType: 'finbooks',
    faculties: ['fkal_fin', 'fkal_isl'],
    goals: ['semester'],
    sdgs: ['SDG 12', 'SDG 4'],
    tags: ['fkal', 'he19', 'he20', 'he21', 'he22', 'he23', 'finance', 'banking', 'islamic', 'book', 'notes'],
    description:
      'Curated Labuan IOFC offshore banking, corporate finance, and Shariah governance reference book with a 100% recycled summary pad for FKAL undergraduates.'
  },
  {
    id: 'umskal-13',
    title: 'Refurbished Keychron Wireless Mechanical Keyboard (Quiet Tactile)',
    category: 'fci',
    categoryLabel: 'FCI Tech and Multimedia',
    price: 78,
    originalPrice: 169,
    co2Saved: 9.1,
    condition: 'Pre-Loved',
    conditionNote: 'Cleaned and Lubed Switches, Mac and Windows Layout',
    sellerName: 'PMFKI UMSKAL Tech Rehab',
    sellerType: 'UMSKAL Student Seller',
    hub: 'Menara UMSKAL Lobby EcoLocker',
    rating: 5.0,
    reviews: 16,
    artType: 'keyboard',
    faculties: ['hc13', 'hc12', 'fkal_fin'],
    goals: ['semester', 'hostel'],
    sdgs: ['SDG 12', 'SDG 9'],
    tags: ['fci', 'hc12', 'hc13', 'pmfki', 'keyboard', 'mechanical', 'coding', 'programming', 'wireless', 'tech'],
    description:
      'Refurbished by FCI UMSKAL student association (PMFKI) technicians to eliminate island electronic waste. Quiet tactile switches suitable for Perpustakaan UMSKAL.'
  },
  {
    id: 'umskal-14',
    title: 'Sungai Pagar Upcycled Sea Glass and Paracord UMSKAL Matric Lanyard',
    category: 'coastal',
    categoryLabel: 'Sungai Pagar Coastal Crafts',
    price: 18,
    originalPrice: 28,
    co2Saved: 1.9,
    condition: 'New Eco-Product',
    conditionNote: 'Handcrafted at UMSKAL, Recycled Marine Cord and ID Sleeve',
    sellerName: 'UMSKAL Sungai Pagar Eco Makers',
    sellerType: 'UMSKAL Coastal Maker',
    hub: 'Dewan Utama (DU) & Podium Atrium',
    rating: 5.0,
    reviews: 53,
    artType: 'beadcraft',
    faculties: ['hostel', 'hc13', 'hc12', 'fkal_fin', 'fkal_isl', 'staff'],
    goals: ['coastal', 'semester'],
    sdgs: ['SDG 14', 'SDG 12', 'SDG 11'],
    tags: ['sungai pagar', 'coastal', 'lanyard', 'matric', 'id', 'craft', 'gift', 'umskal', 'ocean'],
    description:
      'Braided from recovered marine cordage with smooth Pantai Sungai Pagar sea glass accents and a dual slot UMSKAL student matric and hostel access card holder.'
  },
  {
    id: 'umskal-15',
    title: 'Pantai Sungai Pagar Shoreline Recycled Canvas Laptop Tote (15.6")',
    category: 'coastal',
    categoryLabel: 'Sungai Pagar Coastal Crafts',
    price: 26,
    originalPrice: 44,
    co2Saved: 4.6,
    condition: 'New Eco-Product',
    conditionNote: 'Diverts 18 Shoreline PET Bottles, Padded Laptop Sleeve',
    sellerName: 'UMSKAL Beach Clean Up Collective',
    sellerType: 'UMSKAL Coastal Maker',
    hub: 'Kolej Kediaman Mutiara & Anjung Siswa',
    rating: 4.9,
    reviews: 44,
    artType: 'totebag',
    faculties: ['hostel', 'hc13', 'hc12', 'fkal_fin', 'fkal_isl', 'staff'],
    goals: ['coastal', 'zerowaste', 'semester'],
    sdgs: ['SDG 14', 'SDG 12', 'SDG 13'],
    tags: ['sungai pagar', 'pantai', 'ocean', 'plastic', 'tote', 'bag', 'coastal', 'craft', 'hc12', 'zero waste'],
    description:
      'Heavy duty lecture tote woven from South China Sea plastic bottles collected during UMSKAL student beach clean ups, screen printed by HC12 Multimedia designers.'
  },
  {
    id: 'umskal-16',
    title: 'Labuan Upcycled Driftwood and Pandan Desk Caddy Set (HC12 Studio)',
    category: 'coastal',
    categoryLabel: 'Sungai Pagar Coastal Crafts',
    price: 32,
    originalPrice: 50,
    co2Saved: 3.5,
    condition: 'New Eco-Product',
    conditionNote: 'Reclaimed Sungai Pagar Driftwood, Zero Varnish VOCs',
    sellerName: 'HC12 Creative Eco Studio UMSKAL',
    sellerType: 'UMSKAL Coastal Maker',
    hub: 'Menara UMSKAL Lobby EcoLocker',
    rating: 4.9,
    reviews: 29,
    artType: 'bamboo',
    faculties: ['staff', 'fkal_isl', 'hc12', 'hc13', 'hostel'],
    goals: ['coastal', 'hostel'],
    sdgs: ['SDG 14', 'SDG 15', 'SDG 12'],
    tags: ['sungai pagar', 'driftwood', 'pandan', 'organizer', 'desk', 'hostel', 'craft', 'gift', 'hc12'],
    description:
      'Stationery and phone stand crafted from sun cured Pantai Sungai Pagar driftwood paired with two handwoven pandan mug coasters for hostel desks or Menara offices.'
  }
];

/**
 * Generates bespoke, studio-lit vector product illustrations for every UMSKAL item.
 */
function renderProductSVG(artType) {
  const studioThemes = {
    books: ['#0B1F3A', '#163B68', '#F59E0B'],
    tablet: ['#062C30', '#0E7490', '#38BDF8'],
    laptopstand: ['#0F172A', '#26354D', '#38BDF8'],
    calculator: ['#0F1E45', '#1E3A8A', '#FBBF24'],
    lamp: ['#1E1B4B', '#3730A3', '#FDE047'],
    cooker: ['#431407', '#9A3412', '#FDBA74'],
    table: ['#291D12', '#5C4028', '#6EE7B7'],
    tumbler: ['#091930', '#163A69', '#F59E0B'],
    lunchbox: ['#064E3B', '#059669', '#A7F3D0'],
    solar: ['#0F2E1C', '#166534', '#FACC15'],
    blazer: ['#09152B', '#1E3A6D', '#F59E0B'],
    finbooks: ['#132A46', '#0F766E', '#FCD34D'],
    keyboard: ['#13112E', '#312E81', '#818CF8'],
    beadcraft: ['#083344', '#0F766E', '#5EEAD4'],
    totebag: ['#082F49', '#0369A1', '#2DD4BF'],
    bamboo: ['#1A2E05', '#3F6212', '#BEF264']
  };

  const [bg1, bg2, accent] = studioThemes[artType] || ['#0F294A', '#065F46', '#34D399'];

  const illustrations = {
    books: `
      <rect x="112" y="54" width="88" height="114" rx="6" fill="#F8FAFC" opacity="0.92" transform="rotate(-7 156 111)"/>
      <rect x="128" y="48" width="96" height="120" rx="7" fill="#1E3A8A" stroke="${accent}" stroke-width="2"/>
      <rect x="128" y="48" width="16" height="120" rx="3" fill="${accent}"/>
      <rect x="154" y="68" width="54" height="7" rx="3.5" fill="#FFFFFF" opacity="0.92"/>
      <text x="181" y="96" font-family="monospace" font-size="11" font-weight="bold" fill="#93C5FD" text-anchor="middle">IE12103</text>
      <rect x="156" y="126" width="44" height="18" rx="4" fill="#0F172A" opacity="0.45"/>
    `,
    tablet: `
      <rect x="102" y="60" width="156" height="102" rx="11" fill="#0F172A" stroke="${accent}" stroke-width="2.2"/>
      <rect x="116" y="72" width="128" height="78" rx="5" fill="#1E293B"/>
      <path d="M136 128 Q168 86 202 114 T230 92" stroke="${accent}" stroke-width="3" fill="none" stroke-linecap="round"/>
      <line x1="196" y1="44" x2="156" y2="108" stroke="#F8FAFC" stroke-width="5" stroke-linecap="round"/>
      <circle cx="155" cy="110" r="2.8" fill="#F59E0B"/>
    `,
    laptopstand: `
      <path d="M112 156 L248 156 L224 134 L136 134 Z" fill="#94A3B8"/>
      <path d="M148 134 L166 96 M212 134 L194 96" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
      <rect x="118" y="48" width="124" height="76" rx="7" fill="#0F172A" stroke="${accent}" stroke-width="2.2"/>
      <rect x="127" y="57" width="106" height="58" rx="3" fill="#1E293B"/>
      <path d="M142 96 L165 76 L184 90 L214 66" stroke="${accent}" stroke-width="3" fill="none" stroke-linecap="round"/>
    `,
    calculator: `
      <rect x="132" y="40" width="96" height="140" rx="12" fill="#1E293B" stroke="#93C5FD" stroke-width="2"/>
      <rect x="145" y="54" width="70" height="30" rx="5" fill="#BAE6FD"/>
      <text x="208" y="75" font-family="monospace" font-size="13" font-weight="bold" fill="#0F172A" text-anchor="end">fx-570EX</text>
      <g fill="#475569">
        <rect x="145" y="96" width="14" height="11" rx="2.5"/><rect x="164" y="96" width="14" height="11" rx="2.5"/>
        <rect x="183" y="96" width="14" height="11" rx="2.5"/><rect x="201" y="96" width="14" height="11" rx="2.5" fill="${accent}"/>
        <rect x="145" y="113" width="14" height="11" rx="2.5"/><rect x="164" y="113" width="14" height="11" rx="2.5"/>
        <rect x="183" y="113" width="14" height="11" rx="2.5"/><rect x="201" y="113" width="14" height="11" rx="2.5"/>
        <rect x="145" y="130" width="14" height="11" rx="2.5"/><rect x="164" y="130" width="14" height="11" rx="2.5"/>
        <rect x="183" y="130" width="32" height="11" rx="2.5" fill="#38BDF8"/>
      </g>
    `,
    lamp: `
      <polygon points="186,74 128,166 244,166" fill="${accent}" opacity="0.18"/>
      <rect x="134" y="162" width="92" height="10" rx="5" fill="#E2E8F0"/>
      <path d="M158 162 L148 82 Q148 56 178 56 L214 66" stroke="#CBD5E1" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M188 56 L228 72 L220 84 L180 68 Z" fill="${accent}"/>
    `,
    cooker: `
      <ellipse cx="180" cy="86" rx="56" ry="12" fill="#FED7AA"/>
      <rect x="124" y="86" width="112" height="72" rx="16" fill="#F8FAFC"/>
      <path d="M110 104 H124 M236 104 H250" stroke="${accent}" stroke-width="7" stroke-linecap="round"/>
      <circle cx="180" cy="126" r="14" fill="#1E293B" stroke="${accent}" stroke-width="2.5"/>
      <path d="M164 66 Q168 52 164 42 M180 64 Q184 50 180 40 M196 66 Q200 52 196 42" stroke="#FFFFFF" stroke-opacity="0.65" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `,
    table: `
      <polygon points="104,96 256,96 272,114 88,114" fill="#D97706" stroke="#FDE68A" stroke-width="1.5"/>
      <path d="M114 114 L102 166 M246 114 L258 166 M132 114 L126 152 M228 114 L234 152" stroke="#E2E8F0" stroke-width="5" stroke-linecap="round"/>
      <rect x="154" y="64" width="52" height="28" rx="9" fill="${accent}" opacity="0.88"/>
    `,
    tumbler: `
      <rect x="150" y="42" width="60" height="14" rx="5" fill="#E2E8F0"/>
      <path d="M148 58 H212 L204 172 C204 176 198 180 192 180 H168 C162 180 156 176 156 172 Z" fill="#0F294A" stroke="#93C5FD" stroke-width="1.8"/>
      <rect x="151" y="92" width="58" height="24" fill="${accent}"/>
      <text x="180" y="108" font-family="sans-serif" font-size="9.5" font-weight="bold" fill="#0B1F3A" text-anchor="middle">UMSKAL</text>
    `,
    lunchbox: `
      <rect x="112" y="78" width="136" height="82" rx="16" fill="#34D399" stroke="#ECFDF5" stroke-width="2"/>
      <rect x="106" y="70" width="148" height="18" rx="8" fill="#ECFDF5"/>
      <rect x="158" y="78" width="44" height="82" fill="#065F46" opacity="0.32"/>
      <path d="M136 54 H224" stroke="#FDE68A" stroke-width="5" stroke-linecap="round"/>
    `,
    solar: `
      <rect x="120" y="52" width="120" height="116" rx="14" fill="#0F172A" stroke="${accent}" stroke-width="2"/>
      <rect x="132" y="64" width="96" height="82" rx="6" fill="#1D4ED8"/>
      <path d="M164 64 V146 M196 64 V146 M132 92 H228 M132 120 H228" stroke="#93C5FD" stroke-width="1.4" opacity="0.75"/>
      <circle cx="180" cy="157" r="4" fill="#4ADE80"/>
    `,
    blazer: `
      <path d="M144 48 L180 62 L216 48 L244 86 L225 100 L215 80 V172 H145 V80 L135 100 L116 86 Z" fill="#0F294A" stroke="#93C5FD" stroke-width="2"/>
      <polygon points="164,52 180,104 196,52" fill="#F8FAFC"/>
      <polygon points="177,64 183,64 185,98 180,104 175,98" fill="#C8102E"/>
      <circle cx="198" cy="88" r="4" fill="${accent}"/>
      <circle cx="180" cy="118" r="2.8" fill="${accent}"/><circle cx="180" cy="136" r="2.8" fill="${accent}"/>
    `,
    finbooks: `
      <rect x="116" y="56" width="88" height="112" rx="6" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2" transform="rotate(-5 160 112)"/>
      <rect x="136" y="48" width="92" height="118" rx="7" fill="#0F294A" stroke="${accent}" stroke-width="2"/>
      <path d="M154 128 L170 108 L186 118 L208 88" stroke="#34D399" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <text x="182" y="74" font-family="monospace" font-size="10.5" font-weight="bold" fill="${accent}" text-anchor="middle">FKAL IOFC</text>
    `,
    keyboard: `
      <rect x="92" y="72" width="176" height="76" rx="10" fill="#1E293B" stroke="#818CF8" stroke-width="2"/>
      <g fill="#475569">
        <rect x="104" y="84" width="14" height="12" rx="2" fill="#F97316"/>
        <rect x="122" y="84" width="14" height="12" rx="2"/><rect x="140" y="84" width="14" height="12" rx="2"/>
        <rect x="158" y="84" width="14" height="12" rx="2"/><rect x="176" y="84" width="14" height="12" rx="2"/>
        <rect x="194" y="84" width="14" height="12" rx="2"/><rect x="212" y="84" width="14" height="12" rx="2"/>
        <rect x="230" y="84" width="24" height="12" rx="2" fill="#818CF8"/>
        <rect x="104" y="102" width="20" height="12" rx="2"/><rect x="128" y="102" width="14" height="12" rx="2"/>
        <rect x="146" y="102" width="14" height="12" rx="2"/><rect x="164" y="102" width="14" height="12" rx="2"/>
        <rect x="182" y="102" width="14" height="12" rx="2"/><rect x="200" y="102" width="14" height="12" rx="2"/>
        <rect x="218" y="102" width="36" height="12" rx="2" fill="${accent}"/>
        <rect x="134" y="120" width="92" height="13" rx="3" fill="#CBD5E1"/>
      </g>
    `,
    beadcraft: `
      <path d="M148 42 Q180 118 212 42" fill="none" stroke="${accent}" stroke-width="7" stroke-dasharray="6 4"/>
      <rect x="148" y="96" width="64" height="80" rx="9" fill="#F0FDFA" stroke="${accent}" stroke-width="2.5"/>
      <rect x="160" y="112" width="40" height="22" rx="4" fill="#0F294A"/>
      <text x="180" y="127" font-family="sans-serif" font-size="8" font-weight="bold" fill="#FCD34D" text-anchor="middle">UMSKAL</text>
      <rect x="160" y="144" width="40" height="6" rx="3" fill="#0D9488"/>
      <rect x="166" y="156" width="28" height="5" rx="2.5" fill="#94A3B8"/>
    `,
    totebag: `
      <path d="M154 78 C154 44 206 44 206 78" fill="none" stroke="#E0F2FE" stroke-width="6" stroke-linecap="round"/>
      <path d="M126 76 H234 L242 172 H118 Z" fill="#F0FDFA" stroke="${accent}" stroke-width="2"/>
      <path d="M122 140 Q152 126 180 140 T238 138 L242 172 H118 Z" fill="#0284C7" opacity="0.85"/>
      <circle cx="180" cy="112" r="14" fill="#14B8A6" opacity="0.85"/>
    `,
    bamboo: `
      <rect x="122" y="74" width="44" height="94" rx="7" fill="#A3E635" stroke="#ECFCCB" stroke-width="1.8"/>
      <rect x="170" y="94" width="48" height="74" rx="7" fill="#84CC16" stroke="#ECFCCB" stroke-width="1.8"/>
      <path d="M122 106 H166 M122 138 H166 M170 128 H218" stroke="#365314" stroke-width="2"/>
      <circle cx="232" cy="150" r="18" fill="#FDE68A" stroke="#D97706" stroke-width="2"/>
    `
  };

  const vectorArt = illustrations[artType] || illustrations.books;

  return `
    <svg viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="st-${artType}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bg1}" />
          <stop offset="100%" stop-color="${bg2}" />
        </linearGradient>
        <radialGradient id="rim-${artType}" cx="68%" cy="28%" r="62%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.26" />
          <stop offset="100%" stop-color="${accent}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="360" height="220" fill="url(#st-${artType})" />
      <rect width="360" height="220" fill="url(#rim-${artType})" />
      <g stroke="#FFFFFF" stroke-opacity="0.045" stroke-width="1">
        <line x1="0" y1="55" x2="360" y2="55" />
        <line x1="0" y1="110" x2="360" y2="110" />
        <line x1="0" y1="165" x2="360" y2="165" />
        <line x1="90" y1="0" x2="90" y2="220" />
        <line x1="180" y1="0" x2="180" y2="220" />
        <line x1="270" y1="0" x2="270" y2="220" />
      </g>
      <ellipse cx="180" cy="182" rx="74" ry="11" fill="#000000" opacity="0.28" />
      ${vectorArt}
    </svg>
  `;
}

const PRODUCT_PHOTOS = {
  books: 'assets/photos/books.jpg',
  tablet: 'assets/photos/tablet.jpg',
  laptopstand: 'assets/photos/laptopstand.jpg',
  calculator: 'assets/photos/calculator.jpg',
  lamp: 'assets/photos/lamp.jpg',
  cooker: 'assets/photos/cooker.jpg',
  table: 'assets/photos/table.jpg',
  tumbler: 'assets/photos/tumbler.jpg',
  lunchbox: 'assets/photos/lunchbox.jpg',
  solar: 'assets/photos/solar.jpg',
  blazer: 'assets/photos/blazer.jpg',
  finbooks: 'assets/photos/finbooks.jpg',
  keyboard: 'assets/photos/keyboard.jpg',
  beadcraft: 'assets/photos/beadcraft.jpg',
  totebag: 'assets/photos/totebag.jpg',
  bamboo: 'assets/photos/bamboo.jpg'
};

const STUDIO_CONTAIN_TYPES = new Set(['calculator', 'totebag']);
const TOP_ALIGN_TYPES = new Set(['blazer', 'tumbler']);

/**
 * Renders real product photography with tailored framing and automatic SVG fallback.
 */
function renderProductMedia(item) {
  const artType = typeof item === 'string' ? item : item?.artType || 'books';
  const fallbackSrc = PRODUCT_PHOTOS[artType] || PRODUCT_PHOTOS.books;
  const customUrl = typeof item === 'object' && item?.photoUrl ? item.photoUrl.trim() : '';
  const src = customUrl || fallbackSrc;
  const alt = typeof item === 'object' && item?.title ? item.title : 'UMSKAL Marketplace Item';
  const fitClass = customUrl
    ? ''
    : STUDIO_CONTAIN_TYPES.has(artType)
      ? ' is-studio'
      : TOP_ALIGN_TYPES.has(artType)
        ? ' is-top-crop'
        : '';

  return `<img class="product-photo${fitClass}" src="${escapeHTML(src)}" data-fallback="${escapeHTML(fallbackSrc)}" alt="${escapeHTML(alt)}" loading="lazy" decoding="async" />`;
}

document.addEventListener(
  'error',
  (e) => {
    const img = e.target;
    if (img?.tagName === 'IMG' && img.classList.contains('product-photo')) {
      const fb = img.getAttribute('data-fallback');
      if (fb && img.getAttribute('src') !== fb) {
        img.setAttribute('src', fb);
      }
    }
  },
  true
);

/* ============================================================================
   MODULE 2: APPLICATION STATE & LOCALSTORAGE PERSISTENCE (UMSKAL SCOPED)
   ============================================================================ */
const STORAGE_KEYS = {
  CART: 'kaloop_umskal_cart_v1',
  WISHLIST: 'kaloop_umskal_wishlist_v1',
  CUSTOM_ITEMS: 'kaloop_umskal_custom_items_v1',
  THEME: 'kaloop_umskal_theme_v1',
  CAMPUS_STATS: 'kaloop_umskal_stats_v1',
  GEMINI_KEY: 'kaloop_umskal_gemini_session_key'
};

const state = {
  products: [],
  cart: [],
  wishlist: [],
  wishlistOnly: false,
  activeCategory: 'all',
  searchQuery: '',
  conditionFilter: 'all',
  sellerFilter: 'all',
  sortBy: 'featured',
  selectedHub: 'Menara UMSKAL Lobby EcoLocker',
  appliedPromo: null,
  aiRecommendedIds: [],
  campusStats: {
    co2: 2640.5,
    items: 984,
    savings: 19480
  },
  chatHistory: []
};

function loadPersistedState() {
  try {
    const savedCustom = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_ITEMS) || '[]');
    state.products = [...savedCustom, ...INITIAL_PRODUCTS];

    state.cart = JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]');
    state.wishlist = JSON.parse(localStorage.getItem(STORAGE_KEYS.WISHLIST) || '[]');

    const savedStats = JSON.parse(localStorage.getItem(STORAGE_KEYS.CAMPUS_STATS) || 'null');
    if (savedStats && typeof savedStats.co2 === 'number') {
      state.campusStats = savedStats;
    }

    const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'light';
    applyTheme(savedTheme);
  } catch (err) {
    console.warn('State initialization fallback:', err);
    state.products = [...INITIAL_PRODUCTS];
  }
}

function saveCartState() {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
}

function saveWishlistState() {
  localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(state.wishlist));
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem(STORAGE_KEYS.THEME, theme);
  const icon = document.getElementById('theme-icon');
  if (icon) {
    icon.innerHTML =
      theme === 'dark'
        ? '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  }
}

function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3100);
}

function escapeHTML(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* ============================================================================
   MODULE 3: NATURAL-LANGUAGE SEARCH PARSER, FILTERING & CATALOG RENDERER
   ============================================================================ */
function parseSmartSearchQuery(rawQuery) {
  const cleaned = rawQuery.trim().toLowerCase();
  if (!cleaned) return { maxPrice: null, tokens: [], summaryNote: '' };

  let maxPrice = null;
  let working = cleaned;

  const priceMatch = working.match(/(?:under|below|less than|max|<=?)\s*(?:rm\s*)?(\d+(?:\.\d+)?)/i);
  if (priceMatch) {
    maxPrice = parseFloat(priceMatch[1]);
    working = working.replace(priceMatch[0], ' ');
  }

  const stopWords = new Set(['gear', 'items', 'item', 'show', 'me', 'for', 'in', 'with', 'and', 'the', 'rm', 'umskal']);
  const tokens = working
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !stopWords.has(t));

  let summaryNote = '';
  if (maxPrice !== null) {
    summaryNote = `Smart Budget Filter ≤ RM ${maxPrice}`;
  }

  return { maxPrice, tokens, summaryNote };
}

function getFilteredProducts() {
  const { maxPrice, tokens, summaryNote } = parseSmartSearchQuery(state.searchQuery);

  let results = state.products.filter((product) => {
    if (state.wishlistOnly && !state.wishlist.includes(product.id)) return false;
    if (state.activeCategory !== 'all' && product.category !== state.activeCategory) return false;
    if (state.conditionFilter !== 'all' && product.condition !== state.conditionFilter) return false;
    if (state.sellerFilter !== 'all' && product.sellerType !== state.sellerFilter) return false;
    if (maxPrice !== null && product.price > maxPrice) return false;

    if (tokens.length > 0) {
      const searchableBlob = [
        product.title,
        product.categoryLabel,
        product.description,
        product.sellerName,
        product.hub,
        ...(product.tags || []),
        ...(product.faculties || [])
      ]
        .join(' ')
        .toLowerCase();

      const matchesAllTokens = tokens.every((tok) => searchableBlob.includes(tok));
      if (!matchesAllTokens) return false;
    }

    return true;
  });

  results.sort((a, b) => {
    switch (state.sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'co2-desc':
        return b.co2Saved - a.co2Saved;
      case 'rating-desc':
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  return { results, summaryNote };
}

function renderCatalog() {
  const grid = document.getElementById('product-grid');
  const statusEl = document.getElementById('catalog-status');
  const wishlistCountEl = document.getElementById('wishlist-count');
  const wishlistBtn = document.getElementById('wishlist-filter-btn');

  if (wishlistCountEl) wishlistCountEl.textContent = String(state.wishlist.length);
  if (wishlistBtn) wishlistBtn.classList.toggle('active', state.wishlistOnly);

  const { results, summaryNote } = getFilteredProducts();

  if (statusEl) {
    const parts = [`Showing ${results.length} of ${state.products.length} verified UMSKAL items`];
    if (summaryNote) parts.push(summaryNote);
    if (state.wishlistOnly) parts.push('Saved Wishlist Filter Active');
    statusEl.textContent = parts.join(', ');
  }

  if (!grid) return;

  if (results.length === 0) {
    grid.innerHTML = `
      <div class="empty-catalog-box">
        <h3>No matching UMSKAL items found</h3>
        <p style="margin: 8px 0 16px; color: var(--text-secondary);">
          Try broadening your budget, switching UMSKAL category tabs, or asking EcoBot AI.
        </p>
        <button type="button" class="btn btn-outline" id="reset-filters-btn">Reset All Filters</button>
      </div>
    `;
    document.getElementById('reset-filters-btn')?.addEventListener('click', resetAllCatalogFilters);
    return;
  }

  grid.innerHTML = results
    .map((item) => {
      const discountPct = Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100);
      const isSaved = state.wishlist.includes(item.id);
      const isUniquePreLoved = item.condition === 'Pre-Loved';
      const shortHub = item.hub
        .replace(' Lobby EcoLocker', '')
        .replace(' Foyer', '')
        .replace(' & Podium Atrium', '')
        .replace('Kolej Kediaman ', 'KK ');

      return `
        <article class="product-card tilt-3d-surface mobile-3d-scroll-card" data-id="${escapeHTML(item.id)}">
          <div class="product-art-wrap" data-quickview="${escapeHTML(item.id)}">
            <div class="product-badges-top">
              <span class="badge-condition">${escapeHTML(item.condition.replace(/-/g, ' '))}</span>
              ${discountPct > 0 ? `<span class="badge-discount">Save ${discountPct}%</span>` : ''}
            </div>
            <button
              type="button"
              class="wishlist-card-btn ${isSaved ? 'saved' : ''}"
              data-wishlist="${escapeHTML(item.id)}"
              aria-label="Toggle wishlist for ${escapeHTML(item.title)}"
            >
              ${isSaved ? '♥' : '♡'}
            </button>
            <span class="product-co2-chip">${item.co2Saved.toFixed(1)} kg CO₂e saved</span>
            ${renderProductMedia(item)}
          </div>

          <div class="product-body">
            <div class="product-meta-top">
              <span class="product-cat-label">${escapeHTML(item.categoryLabel)}</span>
              <span class="product-rating">★ ${item.rating.toFixed(1)} (${item.reviews})</span>
            </div>

            <h3 class="product-title" data-quickview="${escapeHTML(item.id)}">
              ${escapeHTML(item.title)}
            </h3>

            <div class="seller-row">
              <span class="verified-badge">✓</span>
              <span>${escapeHTML(item.sellerName)}</span>
            </div>

            <div class="product-stock-row">
              <span class="stock-pill ${isUniquePreLoved ? 'scarce' : ''}">
                ${isUniquePreLoved ? '1 Left (Single Pre Loved)' : 'In Anjung Siswa Stock'}
              </span>
              <span class="hub-micro-tag">${escapeHTML(shortHub)}</span>
            </div>

            <p class="product-desc-short">${escapeHTML(item.description)}</p>

            <div class="product-footer">
              <div class="price-block">
                <span class="price-now">RM ${item.price}</span>
                <span class="price-old">RM ${item.originalPrice}</span>
              </div>
              <div class="card-actions">
                <button type="button" class="btn btn-sm btn-outline" data-quickview="${escapeHTML(item.id)}">
                  Inspect
                </button>
                <button type="button" class="btn btn-sm btn-primary" data-addcart="${escapeHTML(item.id)}">
                  Add
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function resetAllCatalogFilters() {
  state.activeCategory = 'all';
  state.searchQuery = '';
  state.conditionFilter = 'all';
  state.sellerFilter = 'all';
  state.sortBy = 'featured';
  state.wishlistOnly = false;

  const searchInput = document.getElementById('search-input');
  const clearBtn = document.getElementById('clear-search-btn');
  if (searchInput) searchInput.value = '';
  if (clearBtn) clearBtn.classList.add('hidden');

  document.querySelectorAll('.cat-tab').forEach((btn) => {
    const active = btn.dataset.category === 'all';
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.query-chip').forEach((c) => c.classList.remove('active'));

  document.getElementById('filter-condition').value = 'all';
  document.getElementById('filter-seller').value = 'all';
  document.getElementById('sort-select').value = 'featured';

  renderCatalog();
}

/* ============================================================================
   MODULE 4: STEP 4 AI CAPABILITY #1 — UMSKAL PROGRAMME SMART AI RECOMMENDER
   ============================================================================ */
function runSmartAIRecommender() {
  const faculty = document.getElementById('ai-faculty')?.value || 'hc13';
  const goal = document.getElementById('ai-goal')?.value || 'semester';
  const budget = parseFloat(document.getElementById('ai-budget')?.value || '140');
  const priority = document.getElementById('ai-priority')?.value || 'balanced';

  const budgetValEl = document.getElementById('ai-budget-val');
  if (budgetValEl) budgetValEl.textContent = `RM ${budget}`;

  const cartIds = new Set(state.cart.map((c) => c.id));

  const programmeBadges = {
    hc13: 'FCI HC13 Match',
    hc12: 'FCI HC12 Match',
    fkal_fin: 'FKAL HE19 and HE20 Match',
    fkal_isl: 'FKAL HE21 to HE23 Match',
    hostel: 'KK Alpha, Beta and Mutiara',
    staff: 'UMSKAL Staff Pick'
  };

  const goalLabels = {
    semester: 'Coursework and Viva',
    hostel: 'Hostel Comfort',
    zerowaste: 'Anjung Siswa Zero Waste',
    coastal: 'Sungai Pagar Craft'
  };

  const scored = state.products.map((product) => {
    let score = 35;
    const reasons = [];

    if (product.faculties?.includes(faculty)) {
      score += 28;
      reasons.push(programmeBadges[faculty] || 'UMSKAL Match');
    }

    if (product.goals?.includes(goal)) {
      score += 24;
      reasons.push(goalLabels[goal] || 'Goal Match');
    }

    const savingsRatio = (product.originalPrice - product.price) / product.originalPrice;
    if (priority === 'co2') {
      score += Math.min(20, product.co2Saved * 1.9);
      if (product.co2Saved >= 6) reasons.push(`High Offset (${product.co2Saved}kg CO₂)`);
    } else if (priority === 'savings') {
      score += Math.max(0, (80 - product.price) * 0.25) + savingsRatio * 15;
      reasons.push(`Saves RM ${product.originalPrice - product.price}`);
    } else if (priority === 'rating') {
      score += (product.rating - 4.4) * 32;
      reasons.push(`★ ${product.rating.toFixed(1)} Peer Verified`);
    } else {
      score += product.co2Saved * 0.9 + savingsRatio * 12 + (product.rating - 4.5) * 14;
      reasons.push(`Saves ${product.co2Saved}kg CO₂`);
    }

    if (product.price <= budget * 0.65) {
      score += 6;
    } else if (product.price > budget) {
      score -= 35;
    }

    if (cartIds.has(product.id)) score -= 12;
    if (state.wishlist.includes(product.id)) {
      score += 8;
      reasons.push('In Your Wishlist');
    }

    const matchConfidence = Math.max(68, Math.min(99, Math.round(score)));
    return { product, score, matchConfidence, reasons: reasons.slice(0, 3) };
  });

  scored.sort((a, b) => b.score - a.score);

  const chosen = [];
  let runningTotal = 0;

  for (const candidate of scored) {
    if (chosen.length >= 3) break;
    if (runningTotal + candidate.product.price <= budget) {
      chosen.push(candidate);
      runningTotal += candidate.product.price;
    }
  }

  if (chosen.length === 0 && scored.length > 0) {
    const cheapestSorted = [...scored].sort((a, b) => a.product.price - b.product.price);
    chosen.push(cheapestSorted[0]);
    runningTotal = cheapestSorted[0].product.price;
  }

  state.aiRecommendedIds = chosen.map((c) => c.product.id);

  const avgConfidence = Math.round(
    chosen.reduce((acc, c) => acc + c.matchConfidence, 0) / Math.max(1, chosen.length)
  );
  const bundleCo2 = chosen.reduce((acc, c) => acc + c.product.co2Saved, 0);
  const discountedTotal = (runningTotal * 0.9).toFixed(2);

  const summaryBanner = document.getElementById('ai-summary-banner');
  const recGrid = document.getElementById('ai-recommendations-grid');

  if (summaryBanner) {
    summaryBanner.innerHTML = `
      <div class="ai-summary-copy">
        <h3>
          <span>Curated ${chosen.length} Item UMSKAL Kit Ready</span>
          <span class="ai-confidence-pill">${avgConfidence}% Confidence Score</span>
        </h3>
        <p>
          Bundle Subtotal: <strong>RM ${runningTotal.toFixed(2)}</strong>,
          With 10% AI Bundle Promo (<code>AIBUNDLE10</code>):
          <strong class="text-emerald">RM ${discountedTotal}</strong>,
          Avoids <strong>${bundleCo2.toFixed(1)} kg CO₂e</strong>
        </p>
      </div>
      <button type="button" class="btn btn-primary" id="add-ai-bundle-btn">
        Add Full UMSKAL Kit (10% Off)
      </button>
    `;

    document.getElementById('add-ai-bundle-btn')?.addEventListener('click', (e) => {
      launchFlyToCartOrb(e.currentTarget);
      chosen.forEach((entry) => addToCart(entry.product.id, 1, true));
      state.appliedPromo = {
        code: 'AIBUNDLE10',
        type: 'percent',
        value: 10,
        label: 'UMSKAL AI Bundle 10% Off'
      };
      updateCartUI();
      openCartDrawer();
      showToast(`Added ${chosen.length} item UMSKAL AI Kit with 10% AIBUNDLE10 discount`);
    });
  }

  if (recGrid) {
    recGrid.innerHTML = chosen
      .map(
        ({ product, matchConfidence, reasons }) => `
        <article class="ai-rec-card tilt-3d-surface mobile-3d-scroll-card">
          <div>
            <div class="ai-rec-top">
              <div class="ai-rec-thumb" data-quickview="${escapeHTML(product.id)}">
                ${renderProductMedia(product)}
              </div>
              <div>
                <span class="ai-match-score">${matchConfidence}% AI Match</span>
                <h4 class="ai-rec-title" data-quickview="${escapeHTML(product.id)}">
                  ${escapeHTML(product.title)}
                </h4>
              </div>
            </div>
            <div class="ai-reason-list" style="margin-top: 10px;">
              ${reasons.map((r) => `<span class="ai-reason-chip">${escapeHTML(r)}</span>`).join('')}
            </div>
          </div>

          <div class="ai-rec-bottom">
            <div class="price-block">
              <span class="price-now">RM ${product.price}</span>
              <span class="price-old">RM ${product.originalPrice}</span>
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-addcart="${escapeHTML(product.id)}">
              Add Item
            </button>
          </div>
        </article>
      `
      )
      .join('');
  }
}

/* ============================================================================
   MODULE 5: SHOPPING CART, CARBON CALCULATOR, PROMOS & UMSKAL CHECKOUT
   ============================================================================ */
const PROMO_CODES = {
  UMSKAL10: { code: 'UMSKAL10', type: 'percent', value: 10, minSubtotal: 0, label: 'UMSKAL EcoCampus 10% Off' },
  AIBUNDLE10: { code: 'AIBUNDLE10', type: 'percent', value: 10, minSubtotal: 0, label: 'UMSKAL AI Bundle 10% Off' },
  SISWA5: { code: 'SISWA5', type: 'flat', value: 5, minSubtotal: 40, label: 'UMSKAL Siswa RM5 Off' }
};

function calculateCartTotals() {
  let subtotal = 0;
  let retailTotal = 0;
  let totalCo2 = 0;
  let itemCount = 0;

  const detailedItems = state.cart
    .map((entry) => {
      const product = state.products.find((p) => p.id === entry.id);
      if (!product) return null;
      subtotal += product.price * entry.qty;
      retailTotal += product.originalPrice * entry.qty;
      totalCo2 += product.co2Saved * entry.qty;
      itemCount += entry.qty;
      return { ...product, qty: entry.qty };
    })
    .filter(Boolean);

  let discount = 0;
  if (state.appliedPromo) {
    if (subtotal >= (state.appliedPromo.minSubtotal || 0)) {
      discount =
        state.appliedPromo.type === 'percent'
          ? subtotal * (state.appliedPromo.value / 100)
          : state.appliedPromo.value;
    } else {
      state.appliedPromo = null;
    }
  }

  discount = Math.min(subtotal, discount);
  const grandTotal = Math.max(0, subtotal - discount);
  const retailSavings = Math.max(0, retailTotal - grandTotal);

  return { detailedItems, itemCount, subtotal, discount, grandTotal, retailSavings, totalCo2 };
}

function addToCart(productId, qty = 1, silent = false) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return;

  const existing = state.cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ id: productId, qty });
  }

  saveCartState();
  updateCartUI();
  runSmartAIRecommender();

  const cartTrigger = document.getElementById('open-cart-btn');
  if (cartTrigger) {
    cartTrigger.classList.remove('cart-bump');
    void cartTrigger.offsetWidth;
    cartTrigger.classList.add('cart-bump');
  }

  if (!silent) {
    showToast(`Added "${product.title.slice(0, 34)}..." (${product.co2Saved}kg CO₂e saved)`);
  }
}

function updateCartItemQty(productId, delta) {
  const index = state.cart.findIndex((c) => c.id === productId);
  if (index === -1) return;

  state.cart[index].qty += delta;
  if (state.cart[index].qty <= 0) {
    state.cart.splice(index, 1);
  }
  saveCartState();
  updateCartUI();
  runSmartAIRecommender();
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx >= 0) {
    state.wishlist.splice(idx, 1);
    showToast('Removed from saved wishlist');
  } else {
    state.wishlist.push(productId);
    showToast('♥ Saved to your UMSKAL Wishlist');
  }
  saveWishlistState();
  renderCatalog();
  runSmartAIRecommender();
}

function updateCartUI() {
  const { detailedItems, itemCount, subtotal, discount, grandTotal, retailSavings, totalCo2 } =
    calculateCartTotals();

  const cartCountEl = document.getElementById('cart-count');
  const navCo2El = document.getElementById('nav-co2-pill');
  const cartCo2El = document.getElementById('cart-co2-total');
  const cartSavingsEl = document.getElementById('cart-retail-savings');
  const container = document.getElementById('cart-items-container');
  const subtotalEl = document.getElementById('cart-subtotal');
  const discountRow = document.getElementById('cart-discount-row');
  const discountLabel = document.getElementById('cart-discount-label');
  const discountVal = document.getElementById('cart-discount-val');
  const grandTotalEl = document.getElementById('cart-grand-total');
  const checkoutBtn = document.getElementById('proceed-checkout-btn');
  const pickupNote = document.getElementById('cart-pickup-note');

  if (cartCountEl) cartCountEl.textContent = String(itemCount);
  if (navCo2El) navCo2El.textContent = `${totalCo2.toFixed(1)} kg CO₂`;
  if (cartCo2El) cartCo2El.textContent = `${totalCo2.toFixed(1)} kg CO₂e`;
  if (cartSavingsEl) cartSavingsEl.textContent = `RM ${retailSavings.toFixed(2)}`;
  if (pickupNote) pickupNote.textContent = `Pickup: ${state.selectedHub}`;

  if (subtotalEl) subtotalEl.textContent = `RM ${subtotal.toFixed(2)}`;
  if (discountRow && discountLabel && discountVal) {
    if (discount > 0 && state.appliedPromo) {
      discountRow.classList.remove('hidden');
      discountLabel.textContent = `${state.appliedPromo.label} (${state.appliedPromo.code})`;
      discountVal.textContent = `-RM ${discount.toFixed(2)}`;
    } else {
      discountRow.classList.add('hidden');
    }
  }
  if (grandTotalEl) grandTotalEl.textContent = `RM ${grandTotal.toFixed(2)}`;
  if (checkoutBtn) checkoutBtn.disabled = detailedItems.length === 0;

  if (!container) return;

  if (detailedItems.length === 0) {
    container.innerHTML = `
      <div class="empty-cart-box">
        <div style="font-size: 2.3rem; margin-bottom: 8px;">🌱</div>
        <h3>Your UMSKAL EcoCart is empty</h3>
        <p style="font-size: 0.84rem; margin-top: 6px;">
          Add verified FCI/FKAL books, KK Alpha/Beta/Mutiara hostel gear, or Sungai Pagar crafts.
        </p>
      </div>
    `;
    return;
  }

  container.innerHTML = detailedItems
    .map(
      (item) => `
      <div class="cart-item">
        <div class="cart-thumb">${renderProductMedia(item)}</div>
        <div class="cart-item-info">
          <div class="cart-item-title">${escapeHTML(item.title)}</div>
          <div class="cart-item-sub">
            RM ${item.price} each, ${(item.co2Saved * item.qty).toFixed(1)} kg CO₂e saved
          </div>
          <div class="cart-item-controls">
            <div class="qty-group">
              <button type="button" class="qty-btn" data-qty-delta="-1" data-id="${escapeHTML(item.id)}" aria-label="Decrease quantity">-</button>
              <span class="qty-val">${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-delta="1" data-id="${escapeHTML(item.id)}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-btn" data-remove="${escapeHTML(item.id)}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join('');
}

function openCartDrawer() {
  document.getElementById('drawer-backdrop')?.classList.remove('hidden');
  const drawer = document.getElementById('cart-drawer');
  if (drawer) {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
  }
}

function closeCartDrawer() {
  document.getElementById('drawer-backdrop')?.classList.add('hidden');
  const drawer = document.getElementById('cart-drawer');
  if (drawer) {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
  }
}

function openQuickViewModal(productId) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return;

  const modalOverlay = document.getElementById('product-modal-overlay');
  const body = document.getElementById('product-modal-body');
  if (!modalOverlay || !body) return;

  const bottlesEquiv = Math.round(product.co2Saved * 12);
  body.innerHTML = `
    <div class="qv-grid">
      <div>
        <div class="qv-art-box">${renderProductMedia(product)}</div>
        <div class="qv-eco-box">
          <strong>Verified UMSKAL Sustainability Breakdown</strong>
          <p style="margin-top: 5px;">
            Choosing this item avoids <strong>${product.co2Saved.toFixed(1)} kg CO₂e</strong>, equivalent
            to diverting about <strong>${bottlesEquiv} plastic bottles</strong> from Pantai Sungai Pagar.
          </p>
          <div style="margin-top: 8px; display: flex; gap: 6px; flex-wrap: wrap;">
            ${(product.sdgs || []).map((s) => `<code>${escapeHTML(s)}</code>`).join('')}
          </div>
        </div>
      </div>

      <div>
        <span class="eyebrow">${escapeHTML(product.categoryLabel)}</span>
        <h2 id="modal-product-title" style="font-size: 1.4rem; margin-bottom: 8px;">
          ${escapeHTML(product.title)}
        </h2>
        <div style="display: flex; gap: 12px; align-items: center; margin-bottom: 12px; font-size: 0.86rem; flex-wrap: wrap;">
          <span class="product-rating">★ ${product.rating.toFixed(1)} (${product.reviews} UMSKAL reviews)</span>
          <strong>${escapeHTML(product.condition.replace(/-/g, ' '))}</strong>
        </div>

        <div class="price-block" style="margin-bottom: 12px;">
          <span class="price-now" style="font-size: 1.65rem;">RM ${product.price}</span>
          <span class="price-old" style="font-size: 1rem;">RM ${product.originalPrice}</span>
          <span class="badge-discount">Save RM ${product.originalPrice - product.price}</span>
        </div>

        <p style="color: var(--text-secondary); font-size: 0.92rem;">
          ${escapeHTML(product.description)}
        </p>

        <div class="qv-seller-card">
          <div><strong>UMSKAL Seller:</strong> ${escapeHTML(product.sellerName)} (${escapeHTML(product.sellerType)})</div>
          <div style="margin-top: 4px;"><strong>Condition Note:</strong> ${escapeHTML(product.conditionNote)}</div>
          <div style="margin-top: 4px;"><strong>UMSKAL Pickup Hub:</strong> ${escapeHTML(product.hub)}</div>
        </div>

        <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 18px;">
          <button type="button" class="btn btn-primary btn-lg" id="qv-add-btn">
            Add to EcoCart (RM ${product.price})
          </button>
          <button type="button" class="btn btn-outline" id="qv-ask-ai-btn">
            Ask EcoBot About Item
          </button>
        </div>
      </div>
    </div>
  `;

  modalOverlay.classList.remove('hidden');

  document.getElementById('qv-add-btn')?.addEventListener('click', (e) => {
    launchFlyToCartOrb(e.currentTarget);
    addToCart(product.id, 1);
    modalOverlay.classList.add('hidden');
    openCartDrawer();
  });

  document.getElementById('qv-ask-ai-btn')?.addEventListener('click', () => {
    modalOverlay.classList.add('hidden');
    openChatbotPanel();
    handleUserChatSubmission(`Tell me if "${product.title}" is worth buying at UMSKAL and what pairs well with it.`);
  });
}

function launchFlyToCartOrb(sourceEl) {
  if (!sourceEl || document.documentElement.getAttribute('data-parallax') === 'off') return;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;
  const cartBtn = document.getElementById('open-cart-btn');
  if (!cartBtn) return;

  const sRect = sourceEl.getBoundingClientRect();
  const tRect = cartBtn.getBoundingClientRect();
  const startX = sRect.left + sRect.width * 0.5;
  const startY = sRect.top + sRect.height * 0.5;
  const endX = tRect.left + tRect.width * 0.5;
  const endY = tRect.top + tRect.height * 0.5;
  const ctrlX = (startX + endX) * 0.5 + (startX < endX ? -48 : 48);
  const ctrlY = Math.min(startY, endY) - 110;

  const orb = document.createElement('span');
  orb.className = 'fly-cart-orb';
  orb.style.transform = `translate3d(${startX.toFixed(1)}px, ${startY.toFixed(1)}px, 0) scale(1.15)`;
  document.body.appendChild(orb);

  const duration = 560;
  const t0 = performance.now();
  const step = (now) => {
    const u = Math.min(1, (now - t0) / duration);
    const e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    const inv = 1 - e;
    const x = inv * inv * startX + 2 * inv * e * ctrlX + e * e * endX;
    const y = inv * inv * startY + 2 * inv * e * ctrlY + e * e * endY;
    const sc = 1.15 - e * 0.72;
    orb.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${sc.toFixed(2)})`;
    orb.style.opacity = String((1 - u * 0.25).toFixed(2));
    if (u < 1) {
      requestAnimationFrame(step);
    } else {
      orb.remove();
    }
  };
  requestAnimationFrame(step);
}

function updateCampusStatsUI() {
  const co2El = document.getElementById('campus-total-co2');
  const itemsEl = document.getElementById('campus-total-items');
  const savingsEl = document.getElementById('campus-total-savings');
  const pctLabel = document.getElementById('goal-percent-label');
  const bar = document.getElementById('goal-progress-bar');

  if (co2El) {
    co2El.textContent = `${state.campusStats.co2.toLocaleString('en-MY', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1
    })} kg`;
  }
  if (itemsEl) itemsEl.textContent = state.campusStats.items.toLocaleString('en-MY');
  if (savingsEl) savingsEl.textContent = `RM ${Math.round(state.campusStats.savings).toLocaleString('en-MY')}`;

  const pct = Math.min(100, (state.campusStats.co2 / 3500) * 100);
  if (pctLabel) pctLabel.textContent = `${pct.toFixed(1)}%`;
  if (bar) bar.style.width = `${pct.toFixed(1)}%`;
}

function openCheckoutModal() {
  const { detailedItems } = calculateCartTotals();
  if (detailedItems.length === 0) {
    showToast('Your UMSKAL EcoCart is empty!');
    return;
  }

  closeCartDrawer();
  const overlay = document.getElementById('checkout-modal-overlay');
  const formView = document.getElementById('checkout-form-view');
  const successView = document.getElementById('order-success-view');
  const hubPreview = document.getElementById('checkout-hub-preview');

  if (hubPreview) hubPreview.textContent = `${state.selectedHub}, Zero Emission Pickup`;
  if (formView) formView.classList.remove('hidden');
  if (successView) successView.classList.add('hidden');
  document.getElementById('payment-step-view')?.classList.add('hidden');
  if (overlay) overlay.classList.remove('hidden');

  renderCheckoutSummaryBox();
}

function renderCheckoutSummaryBox() {
  const box = document.getElementById('checkout-summary-box');
  if (!box) return;

  const { itemCount, subtotal, discount, grandTotal, totalCo2 } = calculateCartTotals();
  const deliveryRadio = document.querySelector('input[name="deliveryMethod"]:checked');
  const runnerFee = deliveryRadio?.value === 'evrunner' ? 2.0 : 0;
  const finalPayable = grandTotal + runnerFee;

  box.innerHTML = `
    <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
      <span>Items (${itemCount})</span>
      <span>RM ${subtotal.toFixed(2)}</span>
    </div>
    ${
      discount > 0
        ? `<div style="display: flex; justify-content: space-between; margin-bottom: 5px; color: var(--eco-emerald-600);">
            <span>Promo Discount</span>
            <span>Save RM ${discount.toFixed(2)}</span>
           </div>`
        : ''
    }
    <div style="display: flex; justify-content: space-between; margin-bottom: 5px;">
      <span>UMSKAL Fulfilment</span>
      <span>${runnerFee === 0 ? 'FREE (UMSKAL EcoLocker)' : 'RM 2.00 (Hostel Bicycle Runner)'}</span>
    </div>
    <div style="display: flex; justify-content: space-between; padding-top: 8px; border-top: 1px solid var(--border-strong); font-size: 1rem;">
      <strong>Total Payable</strong>
      <strong>RM ${finalPayable.toFixed(2)}</strong>
    </div>
    <div style="margin-top: 8px; font-size: 0.78rem; color: var(--eco-emerald-600); font-weight: 600;">
      Order Carbon Offset: ${totalCo2.toFixed(1)} kg CO₂e logged to UMSKAL Ledger
    </div>
  `;
}

/* ============================================================================
   MODULE 6: PEER-TO-PEER UMSKAL STUDENT / CLUB LISTING HANDLER
   ============================================================================ */
function handleSellItemSubmit(e) {
  e.preventDefault();
  const title = document.getElementById('sell-title').value.trim();
  const category = document.getElementById('sell-category').value;
  const condition = document.getElementById('sell-condition').value;
  const price = Math.max(1, parseFloat(document.getElementById('sell-price').value || '25'));
  const originalPrice = Math.max(price + 5, parseFloat(document.getElementById('sell-original-price').value || String(price * 2)));
  const sellerName = document.getElementById('sell-seller-name').value.trim();
  const hub = document.getElementById('sell-hub').value;
  const photoUrl = (document.getElementById('sell-photo-url')?.value || '').trim();
  const desc = document.getElementById('sell-desc').value.trim();

  const catMeta = {
    fci: { label: 'FCI Tech and Multimedia', art: 'books', co2: 4.8 },
    fkal: { label: 'FKAL Finance and Pitching', art: 'finbooks', co2: 4.2 },
    dorm: { label: 'KK Alpha, Beta and Mutiara', art: 'lamp', co2: 5.2 },
    zerowaste: { label: 'Anjung Siswa Zero Waste', art: 'tumbler', co2: 8.4 },
    coastal: { label: 'Sungai Pagar Coastal Crafts', art: 'totebag', co2: 3.9 }
  }[category] || { label: 'UMSKAL Eco Item', art: 'books', co2: 4.0 };

  const newItem = {
    id: `umskal-custom-${Date.now()}`,
    title,
    category,
    categoryLabel: catMeta.label,
    price,
    originalPrice,
    co2Saved: catMeta.co2,
    condition,
    conditionNote: condition === 'Pre-Loved' ? 'Verified UMSKAL Listing (9/10)' : 'UMSKAL Upcycled Craft',
    sellerName,
    sellerType: condition === 'Pre-Loved' ? 'UMSKAL Student Seller' : 'UMSKAL Coastal Maker',
    hub,
    rating: 5.0,
    reviews: 1,
    artType: catMeta.art,
    photoUrl,
    faculties: ['hc13', 'hc12', 'fkal_fin', 'fkal_isl', 'hostel'],
    goals: ['semester', 'hostel'],
    sdgs: ['SDG 12', 'SDG 13'],
    tags: title.toLowerCase().split(/\s+/),
    description: desc
  };

  state.products.unshift(newItem);
  const customSaved = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_ITEMS) || '[]');
  customSaved.unshift(newItem);
  localStorage.setItem(STORAGE_KEYS.CUSTOM_ITEMS, JSON.stringify(customSaved));

  e.target.reset();
  document.getElementById('sell-modal-overlay')?.classList.add('hidden');
  renderCatalog();
  runSmartAIRecommender();
  showToast(`Listed "${title}" on KALoop UMSKAL Marketplace!`);
}

/* ============================================================================
   MODULE 7: STEP 4 AI CAPABILITY #2 — UMSKAL ECOBOT HYBRID AI CONCIERGE
   ============================================================================ */
function getSessionGeminiKey() {
  return sessionStorage.getItem(STORAGE_KEYS.GEMINI_KEY) || '';
}

function updateBotModeBadge() {
  const badge = document.getElementById('bot-mode-badge');
  if (!badge) return;
  badge.textContent = getSessionGeminiKey()
    ? 'Live Gemini 2.5 Flash Active'
    : 'Smart Local AI Active';
}

function appendChatMessage(role, htmlContent, suggestedProducts = []) {
  const log = document.getElementById('chatbot-messages');
  if (!log) return;

  const wrapper = document.createElement('div');
  wrapper.className = `chat-msg ${role}`;

  let cardsHTML = '';
  if (suggestedProducts.length > 0) {
    cardsHTML = `
      <div class="chat-mini-cards">
        ${suggestedProducts
          .slice(0, 3)
          .map(
            (p) => `
          <div class="chat-mini-card">
            <div class="chat-mini-info">
              <strong>${escapeHTML(p.title)}</strong>
              <span>RM ${p.price}, ${p.co2Saved} kg CO₂e saved</span>
            </div>
            <button type="button" class="btn btn-sm btn-primary" data-chat-add="${escapeHTML(p.id)}">
              Add
            </button>
          </div>
        `
          )
          .join('')}
      </div>
    `;
  }

  wrapper.innerHTML = `<div class="msg-bubble">${htmlContent}${cardsHTML}</div>`;
  log.appendChild(wrapper);
  log.scrollTop = log.scrollHeight;
}

function showTypingIndicator() {
  const log = document.getElementById('chatbot-messages');
  if (!log) return null;
  const el = document.createElement('div');
  el.className = 'chat-msg bot';
  el.innerHTML = `<div class="msg-bubble"><div class="typing-dots"><span></span><span></span><span></span></div></div>`;
  log.appendChild(el);
  log.scrollTop = log.scrollHeight;
  return el;
}

function generateLocalSmartAIResponse(userMessage) {
  const q = userMessage.toLowerCase();
  const { detailedItems, grandTotal, totalCo2 } = calculateCartTotals();

  // 1. Cart & Promo Inquiry
  if (q.includes('cart') || q.includes('promo') || q.includes('discount') || q.includes('voucher') || q.includes('coupon')) {
    if (detailedItems.length === 0) {
      const topDeals = [...state.products].sort((a, b) => a.price - b.price).slice(0, 2);
      return {
        html: `Your <strong>UMSKAL EcoCart</strong> is currently empty! Use promo code <code>UMSKAL10</code> for <strong>10% off any UMSKAL order</strong>, or <code>SISWA5</code> for <strong>RM5 off orders ≥ RM40</strong>. Here are two student favorites at Jalan Sungai Pagar:`,
        products: topDeals
      };
    }
    const bestCode = grandTotal >= 40 && grandTotal < 50 ? 'SISWA5' : 'UMSKAL10';
    return {
      html: `You have <strong>${detailedItems.length} UMSKAL item(s)</strong> totaling <strong>RM ${grandTotal.toFixed(2)}</strong>, avoiding <strong>${totalCo2.toFixed(1)} kg CO₂e</strong>!<br><br>💡 <strong>AI Tip:</strong> Apply code <code>${bestCode}</code> in your cart drawer and pick up free at <strong>${escapeHTML(state.selectedHub)}</strong>.`,
      products: []
    };
  }

  // 2. UMSKAL EcoLocker / Pickup / Payment Logistics
  if (q.includes('locker') || q.includes('ecolocker') || q.includes('pickup') || q.includes('where') || q.includes('menara') || q.includes('pay') || q.includes('duitnow')) {
    return {
      html: `<strong>UMSKAL Smart EcoLocker and Payment Guide:</strong><br>1. <strong>5 UMSKAL Hubs:</strong> Menara UMSKAL Lobby, Perpustakaan UMSKAL Foyer, Dewan Utama (DU) and Podium Atrium, KK Alpha and Beta, and KK Mutiara and Anjung Siswa.<br>2. <strong>Collection:</strong> Pay via DuitNow QR or FPX to receive an instant <strong>6 digit Locker PIN</strong>.<br>3. Need hostel block drop off? Select <strong>UMSKAL Student Bicycle Runner (RM 2.00)</strong>.`,
      products: []
    };
  }

  // 3. Selling / Listing Pre-Loved Items at UMSKAL
  if (q.includes('sell') || q.includes('list my') || q.includes('rehome')) {
    return {
      html: `Any active <strong>FCI (HC12 and HC13)</strong> or <strong>FKAL (HE19 to HE23)</strong> student can list items free. Click <strong>"List Item"</strong> in the header, choose your UMSKAL drop off locker, and your listing goes live immediately with a CO<sub>2</sub>e impact badge.`,
      products: []
    };
  }

  // 4. Highest CO2 / Sustainability / SDG Questions
  if (q.includes('co2') || q.includes('carbon') || q.includes('sdg') || q.includes('environment') || q.includes('biodiversity')) {
    const topEco = [...state.products].sort((a, b) => b.co2Saved - a.co2Saved).slice(0, 3);
    return {
      html: `KALoop supports Malaysia’s <strong>Environment and Biodiversity</strong> driver and <strong>UN SDGs 11, 12 and 13</strong> across W.P. Labuan. Here are UMSKAL’s top 3 carbon saving items:`,
      products: topEco
    };
  }

  // 5. FCI UMSKAL (HC12 Multimedia & HC13 E-Commerce)
  if (q.includes('fci') || q.includes('hc13') || q.includes('hc12') || q.includes('ie12103') || q.includes('multimedia') || q.includes('ecommerce') || q.includes('e-commerce')) {
    const budgetMatch = q.match(/(\d+)/);
    const cap =
      budgetMatch && parseInt(budgetMatch[1], 10) >= 20 && parseInt(budgetMatch[1], 10) <= 500
        ? parseInt(budgetMatch[1], 10)
        : 220;
    const fciPicks = state.products
      .filter((p) => (p.faculties.includes('hc13') || p.faculties.includes('hc12')) && p.price <= cap)
      .slice(0, 3);
    return {
      html: `Here are my top <strong>FCI UMSKAL (HC12 Multimedia and HC13 Business Computing and E-Commerce)</strong> picks ready at Menara UMSKAL and Perpustakaan:`,
      products: fciPicks
    };
  }

  // 6. FKAL UMSKAL (HE19–HE23 International Finance, Offshore Banking, Islamic Finance)
  if (q.includes('fkal') || q.includes('he19') || q.includes('he20') || q.includes('he21') || q.includes('he22') || q.includes('he23') || q.includes('finance') || q.includes('blazer') || q.includes('banking')) {
    const fkalPicks = state.products.filter((p) => p.category === 'fkal').slice(0, 3);
    return {
      html: `For <strong>FKAL (HE19 to HE23 International Finance and Banking)</strong> presentations and exams at Dewan Utama and Podium, here are our top verified items:`,
      products: fkalPicks
    };
  }

  // 7. Pantai Sungai Pagar Coastal Crafts
  if (q.includes('sungai pagar') || q.includes('pantai') || q.includes('coastal') || q.includes('craft') || q.includes('tote') || q.includes('ocean')) {
    const coastalPicks = state.products.filter((p) => p.category === 'coastal');
    return {
      html: `Our <strong>Pantai Sungai Pagar Coastal Collection</strong> turns UMSKAL beach clean up plastics and driftwood into student crafted campus essentials:`,
      products: coastalPicks
    };
  }

  // 8. KK Alpha, Beta & Mutiara Hostel Essentials
  if (q.includes('hostel') || q.includes('dorm') || q.includes('alpha') || q.includes('beta') || q.includes('mutiara') || q.includes('tapau')) {
    const dormPicks = state.products.filter((p) => p.category === 'dorm' || p.id === 'umskal-09').slice(0, 3);
    return {
      html: `Staying at <strong>Kolej Kediaman Alpha, Beta, or Mutiara</strong>? These SIRIM certified and zero tapau dorm essentials are ready for campus pickup:`,
      products: dormPicks
    };
  }

  // 9. Budget Queries
  const priceCapMatch = q.match(/(?:under|below|less than|<|rm)\s*(\d+)/i);
  if (priceCapMatch || q.includes('cheap') || q.includes('budget')) {
    const limit = priceCapMatch ? parseFloat(priceCapMatch[1]) : 35;
    const budgetItems = state.products
      .filter((p) => p.price <= limit)
      .sort((a, b) => a.price - b.price)
      .slice(0, 3);

    if (budgetItems.length > 0) {
      return {
        html: `Found verified UMSKAL items at or under <strong>RM ${limit}</strong>:`,
        products: budgetItems
      };
    }
  }

  // 10. General Keyword Match
  const words = q.split(/[^a-z0-9]+/).filter((w) => w.length > 2);
  const keywordHits = state.products.filter((p) => {
    const hay = `${p.title} ${p.description} ${(p.tags || []).join(' ')}`.toLowerCase();
    return words.some((w) => hay.includes(w));
  });

  if (keywordHits.length > 0) {
    return {
      html: `I matched <strong>${keywordHits.length} UMSKAL item(s)</strong> for your query:`,
      products: keywordHits.slice(0, 3)
    };
  }

  const featured = [state.products[0], state.products[7], state.products[14]].filter(Boolean);
  return {
    html: `Salam Sejahtera Warga <strong>UMSKAL</strong>! Ask me for:<br>1. <em>"HC13 E-Commerce kit under RM120"</em><br>2. <em>"FKAL HE19 finance and blazer"</em><br>3. <em>"KK Alpha and Beta hostel items under RM35"</em><br><br>Here are 3 top picks at Jalan Sungai Pagar:`,
    products: featured
  };
}

async function callLiveGeminiAPI(userMessage, apiKey) {
  const catalogDigest = state.products.map((p) => ({
    id: p.id,
    title: p.title,
    priceRM: p.price,
    co2SavedKg: p.co2Saved,
    condition: p.condition,
    hub: p.hub
  }));

  const systemInstruction = `You are UMSKAL EcoBot AI for KALoop (UMSKAL EcoMart), exclusively serving Universiti Malaysia Sabah Kampus Antarabangsa Labuan (Jalan Sungai Pagar, 87000 W.P. Labuan) for Course IE12103 E-Commerce (Driver: Environment & Biodiversity, SDGs 11, 12, 13).
Only reference UMSKAL facilities: FCI (HC12 Multimedia, HC13 Business Computing/E-Commerce), FKAL (HE19-HE23 International Finance/Banking), Menara UMSKAL, Perpustakaan UMSKAL, Dewan Utama, Anjung Siswa, Kolej Kediaman Alpha, Beta, Mutiara, and Pantai Sungai Pagar.
Keep replies under 85 words. Mention exact RM prices and kg CO2 saved from: ${JSON.stringify(catalogDigest)}.
Promo codes: UMSKAL10 (10% off), SISWA5 (RM5 off >= RM40).`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: 'user', parts: [{ text: userMessage }] }]
    })
  });

  if (!res.ok) throw new Error(`Gemini HTTP ${res.status}`);
  const data = await res.json();
  const replyText =
    data?.candidates?.[0]?.content?.parts?.[0]?.text || 'Here are recommended UMSKAL eco-items!';

  const localMatch = generateLocalSmartAIResponse(userMessage);
  return {
    html: escapeHTML(replyText).replace(/\n/g, '<br>'),
    products: localMatch.products
  };
}

async function handleUserChatSubmission(messageText) {
  const trimmed = messageText.trim();
  if (!trimmed) return;

  appendChatMessage('user', escapeHTML(trimmed));
  const typingNode = showTypingIndicator();

  const apiKey = getSessionGeminiKey();
  if (apiKey) {
    try {
      const liveReply = await callLiveGeminiAPI(trimmed, apiKey);
      typingNode?.remove();
      appendChatMessage('bot', liveReply.html, liveReply.products);
      return;
    } catch (err) {
      console.warn('Gemini API fallback to Smart Local AI:', err);
    }
  }

  setTimeout(() => {
    typingNode?.remove();
    const reply = generateLocalSmartAIResponse(trimmed);
    appendChatMessage('bot', reply.html, reply.products);
  }, 380);
}

function initChatbotGreeting() {
  const log = document.getElementById('chatbot-messages');
  if (!log) return;
  log.innerHTML = '';
  appendChatMessage(
    'bot',
    `<strong>Hello Warga UMSKAL!</strong> I am your <strong>UMSKAL EcoBot AI</strong>. I can build bundles for <strong>FCI (HC12 and HC13)</strong>, <strong>FKAL (HE19 to HE23)</strong>, or <strong>KK Alpha, Beta and Mutiara</strong>, track CO<sub>2</sub>e savings, and share promo codes.`,
    []
  );
  updateBotModeBadge();
}

function openChatbotPanel() {
  const panel = document.getElementById('chatbot-panel');
  const badge = document.getElementById('chatbot-unread-badge');
  if (panel) panel.classList.remove('hidden');
  if (badge) badge.textContent = 'ON';
  // Avoid immediately popping open the mobile virtual keyboard before the user sees prompts
  const isTouchOrMobile =
    window.innerWidth <= 768 || window.matchMedia?.('(hover: none), (pointer: coarse)')?.matches;
  if (!isTouchOrMobile) {
    document.getElementById('chatbot-input')?.focus();
  }
}

/* ============================================================================
   MODULE 8: EVENT LISTENERS & INITIALIZATION BOOTSTRAP
   ============================================================================ */
function bindEventListeners() {
  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  const mobileBtn = document.getElementById('mobile-menu-btn');
  const primaryNav = document.getElementById('primary-nav');
  mobileBtn?.addEventListener('click', () => {
    const isOpen = primaryNav?.classList.toggle('mobile-open');
    mobileBtn.setAttribute('aria-expanded', String(Boolean(isOpen)));
  });
  primaryNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      primaryNav.classList.remove('mobile-open');
      mobileBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  document.getElementById('pickup-hub-select')?.addEventListener('change', (e) => {
    state.selectedHub = e.target.value;
    updateCartUI();
    showToast(`📍 UMSKAL pickup set to ${state.selectedHub}`);
  });

  document.getElementById('wishlist-filter-btn')?.addEventListener('click', () => {
    state.wishlistOnly = !state.wishlistOnly;
    renderCatalog();
    scrollToSectionExact('#marketplace');
  });

  const searchInput = document.getElementById('search-input');
  const clearSearchBtn = document.getElementById('clear-search-btn');
  searchInput?.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    clearSearchBtn?.classList.toggle('hidden', !state.searchQuery);
    renderCatalog();
  });
  clearSearchBtn?.addEventListener('click', () => {
    state.searchQuery = '';
    if (searchInput) searchInput.value = '';
    clearSearchBtn.classList.add('hidden');
    document.querySelectorAll('.query-chip').forEach((c) => c.classList.remove('active'));
    renderCatalog();
  });

  document.querySelectorAll('.query-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const query = chip.dataset.query || '';
      const alreadyActive = chip.classList.contains('active');
      document.querySelectorAll('.query-chip').forEach((c) => c.classList.remove('active'));

      if (alreadyActive) {
        state.searchQuery = '';
        if (searchInput) searchInput.value = '';
        clearSearchBtn?.classList.add('hidden');
      } else {
        chip.classList.add('active');
        state.searchQuery = query;
        if (searchInput) searchInput.value = query;
        clearSearchBtn?.classList.remove('hidden');
      }
      renderCatalog();
    });
  });

  document.getElementById('category-tabs')?.addEventListener('click', (e) => {
    const tab = e.target.closest('.cat-tab');
    if (!tab) return;
    state.activeCategory = tab.dataset.category || 'all';
    document.querySelectorAll('.cat-tab').forEach((btn) => {
      const isSelected = btn === tab;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });
    if (window.innerWidth > 768) {
      tab.scrollIntoView?.({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
    renderCatalog();
  });

  document.querySelectorAll('[data-cat-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      const cat = link.getAttribute('data-cat-jump') || 'all';
      state.activeCategory = cat;
      document.querySelectorAll('.cat-tab').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.category === cat);
      });
      renderCatalog();
    });
  });

  document.getElementById('filter-condition')?.addEventListener('change', (e) => {
    state.conditionFilter = e.target.value;
    renderCatalog();
  });
  document.getElementById('filter-seller')?.addEventListener('change', (e) => {
    state.sellerFilter = e.target.value;
    renderCatalog();
  });
  document.getElementById('sort-select')?.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderCatalog();
  });

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-addcart]');
    if (addBtn) {
      launchFlyToCartOrb(addBtn);
      addToCart(addBtn.getAttribute('data-addcart'), 1);
      if (!addBtn.dataset.animating) {
        const origText = addBtn.textContent;
        addBtn.dataset.animating = '1';
        addBtn.classList.add('btn-added-state');
        addBtn.textContent = '✓ Added';
        setTimeout(() => {
          addBtn.classList.remove('btn-added-state');
          addBtn.textContent = origText;
          delete addBtn.dataset.animating;
        }, 900);
      }
      return;
    }

    const qvTrigger = e.target.closest('[data-quickview]');
    if (qvTrigger) {
      openQuickViewModal(qvTrigger.getAttribute('data-quickview'));
      return;
    }

    const wishBtn = e.target.closest('[data-wishlist]');
    if (wishBtn) {
      e.stopPropagation();
      toggleWishlist(wishBtn.getAttribute('data-wishlist'));
      return;
    }

    const chatAddBtn = e.target.closest('[data-chat-add]');
    if (chatAddBtn) {
      launchFlyToCartOrb(chatAddBtn);
      addToCart(chatAddBtn.getAttribute('data-chat-add'), 1);
      return;
    }
  });

  document.getElementById('ai-recommender-form')?.addEventListener('input', runSmartAIRecommender);
  document.getElementById('ai-recommender-form')?.addEventListener('change', runSmartAIRecommender);

  document.getElementById('open-cart-btn')?.addEventListener('click', openCartDrawer);
  document.getElementById('close-cart-btn')?.addEventListener('click', closeCartDrawer);
  document.getElementById('drawer-backdrop')?.addEventListener('click', closeCartDrawer);

  document.getElementById('cart-items-container')?.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      updateCartItemQty(qtyBtn.dataset.id, parseInt(qtyBtn.dataset.qtyDelta, 10));
      return;
    }
    const remBtn = e.target.closest('[data-remove]');
    if (remBtn) {
      state.cart = state.cart.filter((c) => c.id !== remBtn.dataset.remove);
      saveCartState();
      updateCartUI();
      runSmartAIRecommender();
    }
  });

  document.getElementById('promo-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('promo-input');
    const feedback = document.getElementById('promo-feedback');
    const raw = (input?.value || '').trim().toUpperCase();
    const promo = PROMO_CODES[raw];

    if (!promo) {
      if (feedback) {
        feedback.style.color = 'var(--ums-crimson)';
        feedback.textContent = 'Invalid code. Try UMSKAL10 or SISWA5.';
      }
      return;
    }

    const { subtotal } = calculateCartTotals();
    if (subtotal < promo.minSubtotal) {
      if (feedback) {
        feedback.style.color = 'var(--ums-crimson)';
        feedback.textContent = `${promo.code} requires minimum RM ${promo.minSubtotal} cart subtotal.`;
      }
      return;
    }

    state.appliedPromo = promo;
    if (feedback) {
      feedback.style.color = 'var(--eco-emerald-600)';
      feedback.textContent = `✓ Applied ${promo.label}!`;
    }
    updateCartUI();
  });

  document.getElementById('proceed-checkout-btn')?.addEventListener('click', openCheckoutModal);
  document.getElementById('close-checkout-modal-btn')?.addEventListener('click', () => {
    document.getElementById('checkout-modal-overlay')?.classList.add('hidden');
  });

  document.querySelectorAll('#checkout-form input[type="radio"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      const groupName = radio.name;
      document.querySelectorAll(`#checkout-form input[name="${groupName}"]`).forEach((r) => {
        r.closest('.radio-card')?.classList.toggle('selected', r.checked);
      });
      renderCheckoutSummaryBox();
    });
  });

  document.getElementById('checkout-form')?.addEventListener('submit', handleCheckoutSubmit);

  document.getElementById('close-product-modal-btn')?.addEventListener('click', () => {
    document.getElementById('product-modal-overlay')?.classList.add('hidden');
  });
  document.getElementById('open-sell-modal-btn')?.addEventListener('click', () => {
    document.getElementById('sell-modal-overlay')?.classList.remove('hidden');
  });
  document.getElementById('footer-sell-btn')?.addEventListener('click', () => {
    document.getElementById('sell-modal-overlay')?.classList.remove('hidden');
  });
  document.getElementById('close-sell-modal-btn')?.addEventListener('click', () => {
    document.getElementById('sell-modal-overlay')?.classList.add('hidden');
  });
  document.getElementById('sell-item-form')?.addEventListener('submit', handleSellItemSubmit);

  document.querySelectorAll('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.add('hidden');
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCartDrawer();
      document.querySelectorAll('.modal-overlay').forEach((o) => o.classList.add('hidden'));
    }
  });

  document.getElementById('chatbot-toggle-btn')?.addEventListener('click', () => {
    const panel = document.getElementById('chatbot-panel');
    if (panel?.classList.contains('hidden')) {
      openChatbotPanel();
    } else {
      panel?.classList.add('hidden');
    }
  });
  document.getElementById('chatbot-close-btn')?.addEventListener('click', () => {
    document.getElementById('chatbot-panel')?.classList.add('hidden');
  });
  document.getElementById('hero-ask-ai-btn')?.addEventListener('click', openChatbotPanel);
  document.getElementById('open-chat-from-ai-btn')?.addEventListener('click', openChatbotPanel);
  document.getElementById('footer-chat-btn')?.addEventListener('click', openChatbotPanel);

  document.getElementById('chatbot-reset-btn')?.addEventListener('click', () => {
    initChatbotGreeting();
    showToast('UMSKAL EcoBot conversation reset');
  });

  document.getElementById('chatbot-settings-btn')?.addEventListener('click', () => {
    document.getElementById('chatbot-api-drawer')?.classList.toggle('hidden');
  });

  document.getElementById('save-api-key-btn')?.addEventListener('click', () => {
    const keyInput = document.getElementById('gemini-api-key-input');
    const val = (keyInput?.value || '').trim();
    if (!val) {
      showToast('Enter a valid Gemini API key or use Local AI mode');
      return;
    }
    sessionStorage.setItem(STORAGE_KEYS.GEMINI_KEY, val);
    updateBotModeBadge();
    document.getElementById('chatbot-api-drawer')?.classList.add('hidden');
    showToast('⚡ Switched UMSKAL EcoBot to Live Gemini 2.5 Flash mode!');
  });

  document.getElementById('clear-api-key-btn')?.addEventListener('click', () => {
    sessionStorage.removeItem(STORAGE_KEYS.GEMINI_KEY);
    const keyInput = document.getElementById('gemini-api-key-input');
    if (keyInput) keyInput.value = '';
    updateBotModeBadge();
    document.getElementById('chatbot-api-drawer')?.classList.add('hidden');
    showToast('Switched EcoBot to Smart Local AI Engine');
  });

  document.getElementById('chatbot-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chatbot-input');
    if (!input || !input.value.trim()) return;
    const text = input.value;
    input.value = '';
    handleUserChatSubmission(text);
  });

  document.getElementById('chatbot-quick-prompts')?.addEventListener('click', (e) => {
    const pill = e.target.closest('.chat-prompt-pill');
    if (!pill) return;
    handleUserChatSubmission(pill.dataset.prompt || '');
  });
}

/* ============================================================================
   MODULE 9: MULTI-STYLE 60FPS 3D SECTION PARALLAX & SCROLLSPY NAVIGATION ENGINE
   6 Distinct Section-Specific 3D Modes (via section[data-parallax="..."]):
   1. hero-depth        : Multi-layer background/midground/foreground speed split + scroll-out scale/fade
   2. isometric-tilt    : Perspective + scroll-linked & cursor-hover rotateX/rotateY 3D isometric tilt
   3. staggered-planes  : Anchored form/control column while companion cards glide at staggered speeds
   4. z-focus-zoom      : Z-axis translateZ/scale focal zoom with depth-of-field fade at viewport edges
   5. atmospheric-drift : Lateral + vertical opposing scroll drift across panoramic banner layers
   6. perspective-deck  : Staggered 3D perspective unstacking (rotateX/translateY) + row z-index overlap
   UX & Performance Guarantees:
   - IntersectionObserver gates active sections so off-screen sections use zero CPU
   - Central touch/reading deadzone locks cards to 0px/0deg identity where users tap/click
   - Single toggleable class `body.no-parallax` + `prefers-reduced-motion` support
   - Exact header-compensated smooth anchor jumps + live ScrollSpy `.nav-link.is-active`
   ============================================================================ */
const PARALLAX_STORAGE_KEY = 'kaloop_umskal_parallax_v1';
let requestSceneCacheRebuild = null;
const sharedScrollState = {
  targetY: 0,
  smoothY: 0,
  velocity: 0,
  maxScroll: 1,
  vw: 1280,
  vh: 800,
  mouseX: 0,
  mouseY: 0,
  smoothMouseX: 0,
  smoothMouseY: 0
};

function getUntransformedBox(el) {
  let top = 0;
  let left = 0;
  let cur = el;
  while (cur && cur !== document.body && cur !== document.documentElement) {
    top += cur.offsetTop || 0;
    left += cur.offsetLeft || 0;
    cur = cur.offsetParent;
  }
  return {
    top,
    left,
    width: el.offsetWidth || 1,
    height: el.offsetHeight || 1
  };
}

function scrollToSectionExact(selector) {
  if (!selector || selector === '#') return;
  const target = document.querySelector(selector);
  if (!target) return;

  const primaryNav = document.getElementById('primary-nav');
  const mobileBtn = document.getElementById('mobile-menu-btn');
  if (primaryNav?.classList.contains('mobile-open')) {
    primaryNav.classList.remove('mobile-open');
    mobileBtn?.setAttribute('aria-expanded', 'false');
  }

  const headerEl = document.getElementById('main-header');
  const headerH = headerEl ? headerEl.offsetHeight : 68;
  const rawTop = selector === '#hero' ? 0 : Math.max(0, getUntransformedBox(target).top - headerH - 6);
  const noMotion =
    document.body.classList.contains('no-parallax') ||
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);

  window.scrollTo({
    top: rawTop,
    behavior: noMotion ? 'auto' : 'smooth'
  });
}

function initParallaxAndRevealEngine() {
  const prefersReduced = Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
  const savedPref = localStorage.getItem(PARALLAX_STORAGE_KEY);
  let parallaxEnabled = savedPref !== null ? savedPref === 'true' : !prefersReduced;

  const progressBar = document.getElementById('scroll-progress-bar');
  const toggleBtn = document.getElementById('toggle-parallax-btn');
  const perspectiveGridEl = document.getElementById('bg-perspective-grid');
  const marqueeTrackEl = document.querySelector('.marquee-track');
  const heroSectionEl = document.getElementById('hero');
  const heroStageEl = document.querySelector('#hero .hero-parallax-stage');

  // Inject decorative parting cloud layers inside #hero stage (zero change to page text/info)
  let tpCloudLeft = null;
  let tpCloudRight = null;
  if (heroStageEl && !heroStageEl.querySelector('.tp-hero-cloud')) {
    tpCloudLeft = document.createElement('div');
    tpCloudLeft.className = 'tp-hero-cloud tp-cloud-left';
    tpCloudLeft.setAttribute('aria-hidden', 'true');
    tpCloudRight = document.createElement('div');
    tpCloudRight.className = 'tp-hero-cloud tp-cloud-right';
    tpCloudRight.setAttribute('aria-hidden', 'true');
    heroStageEl.append(tpCloudLeft, tpCloudRight);
  }

  document.documentElement.classList.add('js-parallax-ready', 'js-60fps-3d');

  // Magnetic CTA buttons on fine-pointer desktops (cleared on pointerdown so clicks never shift)
  document.querySelectorAll('.hero-cta-group .btn, .btn-sell-nav').forEach((btn) => {
    btn.classList.add('btn-magnetic');
    btn.addEventListener('pointermove', (e) => {
      if (!parallaxEnabled || e.pointerType === 'touch' || sharedScrollState.vw <= 768) return;
      const r = btn.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 8;
      const dy = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 6;
      btn.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
      btn.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
    });
    const resetMag = () => {
      btn.style.setProperty('--mag-x', '0px');
      btn.style.setProperty('--mag-y', '0px');
    };
    btn.addEventListener('pointerdown', resetMag, { passive: true });
    btn.addEventListener('pointerleave', resetMag, { passive: true });
  });

  // IntersectionObserver tracks ONLY visible [data-parallax] sections so off-screen sections cost 0 CPU
  const visibleSections = new Set();
  const observedSections = Array.from(document.querySelectorAll('section[data-parallax]'));
  if ('IntersectionObserver' in window) {
    const secObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleSections.add(entry.target);
          else visibleSections.delete(entry.target);
        });
        wakeRenderLoop();
      },
      { rootMargin: '260px 0px 260px 0px', threshold: 0 }
    );
    observedSections.forEach((sec) => {
      visibleSections.add(sec);
      secObserver.observe(sec);
    });
  } else {
    observedSections.forEach((sec) => visibleSections.add(sec));
  }

  let stageActors = [];
  let contentActors = [];
  let cinemaWindows = [];
  let wheelStepItems = [];
  let wheelSdgItems = [];
  let activeWheelStep = -1;
  let activeWheelSdg = -1;
  let navSpyTargets = [];
  let cachedHeaderH = 68;
  let heroBox = { top: 0, height: 700 };
  let actorMap = new WeakMap();
  let hoveredActor = null;
  let activeNavHref = '';

  const navLinks = Array.from(document.querySelectorAll('#primary-nav .nav-link[href^="#"]')).filter(
    (a) => a.getAttribute('href') !== '#'
  );

  // Exact header-compensated smooth scrolling for all internal #hash links
  document.addEventListener('click', (e) => {
    const hashLink = e.target.closest?.('a[href^="#"]');
    if (!hashLink) return;
    const href = hashLink.getAttribute('href');
    if (!href || href === '#') return;
    if (document.querySelector(href)) {
      e.preventDefault();
      scrollToSectionExact(href);
    }
  });

  function updateScrollSpy(scrollY) {
    if (!navSpyTargets.length) return;
    const probe = scrollY + cachedHeaderH + Math.min(220, sharedScrollState.vh * 0.28);
    const nearBottom = scrollY >= sharedScrollState.maxScroll - 48;

    let matchedHref = '';
    if (nearBottom) {
      matchedHref = navSpyTargets[navSpyTargets.length - 1].href;
    } else {
      for (let i = navSpyTargets.length - 1; i >= 0; i--) {
        if (probe >= navSpyTargets[i].top) {
          matchedHref = navSpyTargets[i].href;
          break;
        }
      }
    }

    if (matchedHref !== activeNavHref) {
      activeNavHref = matchedHref;
      navLinks.forEach((link) => {
        const isCurrent = link.getAttribute('href') === matchedHref;
        link.classList.toggle('is-active', isCurrent);
        if (isCurrent) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  }

  function registerSectionActors(selector, mode, preset = {}) {
    const nodes = Array.from(document.querySelectorAll(selector));
    if (!nodes.length) return;
    const vw = Math.max(320, sharedScrollState.vw);

    nodes.forEach((el, idx) => {
      if (actorMap.has(el)) return;
      el.classList.add('p3d-actor');
      if (preset.isCard) {
        el.classList.add('tilt-3d-surface');
      }
      if (el.classList.contains('reveal-up')) {
        el.classList.add('is-visible');
      }

      const section = el.closest('section[data-parallax]');
      const box = getUntransformedBox(el);
      const centerX = box.left + box.width * 0.5;
      const colNorm = Math.max(-1, Math.min(1, (centerX - vw * 0.5) / Math.max(180, vw * 0.34)));
      const cols = preset.cols || 3;
      const rowIdx = Math.floor(idx / cols);
      const colIdx = idx % cols;

      if (mode === 'perspective-deck') {
        el.style.zIndex = String(Math.max(1, 30 - rowIdx));
      }

      const actor = {
        el,
        section,
        mode,
        idx,
        rowIdx,
        colIdx,
        top: box.top,
        bottom: box.top + box.height,
        centerY: box.top + box.height * 0.5,
        colNorm,
        speed: preset.speed ?? 0.18,
        fadeOut: Boolean(preset.fadeOut),
        isCard: Boolean(preset.isCard),
        maxHoverDeg: preset.maxHoverDeg ?? 6.5,
        hoverTiltX: 0,
        hoverTiltY: 0,
        hoverLiftZ: 0,
        targetTiltX: 0,
        targetTiltY: 0,
        targetLiftZ: 0
      };
      actorMap.set(el, actor);
      contentActors.push(actor);
    });
  }

  function rebuildSceneCache() {
    sharedScrollState.vw = document.documentElement.clientWidth || window.innerWidth || 1280;
    sharedScrollState.vh = document.documentElement.clientHeight || window.innerHeight || 800;
    sharedScrollState.maxScroll = Math.max(1, document.documentElement.scrollHeight - sharedScrollState.vh);
    cachedHeaderH = document.getElementById('main-header')?.offsetHeight || 68;

    if (heroSectionEl) {
      heroBox = getUntransformedBox(heroSectionEl);
    }

    // Cache ScrollSpy section positions (zero layout reads during scroll!)
    navSpyTargets = navLinks
      .map((link) => {
        const href = link.getAttribute('href');
        const sec = href ? document.querySelector(href) : null;
        return sec ? { href, top: getUntransformedBox(sec).top } : null;
      })
      .filter(Boolean)
      .sort((a, b) => a.top - b.top);

    stageActors = [];
    contentActors = [];
    cinemaWindows = [];
    wheelStepItems = [];
    wheelSdgItems = [];
    actorMap = new WeakMap();

    // Cache TinyPod-style expanding rounded cinema windows (.parallax-window)
    document.querySelectorAll('.parallax-window').forEach((winEl) => {
      const box = getUntransformedBox(winEl);
      cinemaWindows.push({
        el: winEl,
        photoEl: winEl.querySelector('.pw-photo-bg'),
        top: box.top,
        bottom: box.top + box.height,
        centerY: box.top + box.height * 0.5
      });
    });

    // Cache tactile click-wheel progressive cards (#how-it-works & #sdg-impact)
    document.querySelectorAll('#how-it-works .step-card').forEach((el) => {
      const box = getUntransformedBox(el);
      wheelStepItems.push({ el, centerY: box.top + box.height * 0.5 });
    });
    document.querySelectorAll('#sdg-impact .sdg-card').forEach((el) => {
      const box = getUntransformedBox(el);
      wheelSdgItems.push({ el, centerY: box.top + box.height * 0.5 });
    });

    // 1. Background & Panoramic Banner Layers ([data-parallax-speed], [data-mouse-depth])
    document.querySelectorAll('[data-parallax-speed], [data-mouse-depth]').forEach((node) => {
      if (node.classList.contains('hero-card-stage') || node.classList.contains('pw-photo-bg')) {
        node.style.transform = '';
        return;
      }
      const section = node.closest('section[data-parallax]');
      const anchor = node.closest('.parallax-window, .parallax-scene') || node;
      const box = getUntransformedBox(anchor);
      const isAtmosphericBanner = section?.getAttribute('data-parallax') === 'atmospheric-drift';
      stageActors.push({
        el: node,
        section,
        isAtmosphericBanner,
        top: box.top,
        bottom: box.top + box.height,
        centerY: box.top + box.height * 0.5,
        speed: parseFloat(node.dataset.parallaxSpeed || '0'),
        mouseDepth: parseFloat(node.dataset.mouseDepth || '0')
      });
    });

    // MODE 1: Hero Multi-Layer Depth Parallax (bg/mid/fg vertical speed split + scroll-out fade/scale)
    // Note: .hero-cta-group stays at exact 1:1 layout position so Hero CTA taps never shift!
    registerSectionActors('.hero-badges', 'hero-depth', { speed: -0.26, fadeOut: true });
    registerSectionActors('.hero-title', 'hero-depth', { speed: -0.18, fadeOut: true });
    registerSectionActors('.hero-subtitle', 'hero-depth', { speed: -0.11, fadeOut: true });
    registerSectionActors('.live-activity-pill, .hero-trust-row', 'hero-depth', { speed: 0.08, fadeOut: true });

    // MODE 2: Stats / Impact / Ledger — 3D Isometric Tilt (scroll-linked + cursor-hover rotateX/rotateY)
    registerSectionActors('.hero-impact-card', 'isometric-tilt', { isCard: true, maxHoverDeg: 7 });
    registerSectionActors('#sdg-impact .driver-feature-card, #sdg-impact .sdg-card', 'isometric-tilt', {
      isCard: true,
      maxHoverDeg: 6.5
    });

    // MODE 3: Split / Recommender / Contact — Staggered Offset Planes
    // (#ai-recommender-form and #contact-form stay 100% anchored so <select> & inputs align 1:1!)
    registerSectionActors('#ai-recommender .ai-rec-card', 'staggered-planes', {
      isCard: true,
      cols: 3,
      maxHoverDeg: 6
    });
    registerSectionActors('#contact .contact-item', 'staggered-planes', {
      isCard: true,
      cols: 1,
      maxHoverDeg: 4.5
    });

    // MODE 4: Hubs / Workflow & About Showcase — Z-Axis Focus Zoom (translateZ / scale focal depth)
    registerSectionActors('#how-it-works .step-card', 'z-focus-zoom', {
      isCard: true,
      cols: 4,
      maxHoverDeg: 6
    });
    registerSectionActors('#about .about-card, #about .team-card', 'z-focus-zoom', {
      isCard: true,
      cols: 4,
      maxHoverDeg: 6
    });

    // MODE 6: Marketplace & Testimonials — Perspective Deck / Z-Index Overlap
    // (.catalog-toolbar and .faq-block stay 100% anchored so search, chips, tabs & accordions align 1:1!)
    registerSectionActors('#marketplace .product-card', 'perspective-deck', {
      isCard: true,
      cols: sharedScrollState.vw <= 768 ? 1 : sharedScrollState.vw <= 960 ? 2 : 3,
      maxHoverDeg: 6
    });
    registerSectionActors('#campus-voices .testimonial-card', 'perspective-deck', {
      isCard: true,
      cols: sharedScrollState.vw <= 960 ? 1 : 3,
      maxHoverDeg: 6
    });

    // Subtle header depth across sections (non-interactive titles/eyebrows only)
    registerSectionActors('.section-header .eyebrow, .section-header-split .eyebrow', 'hero-depth', { speed: -0.1 });

    // Ensure all .reveal-up elements are visible
    document.querySelectorAll('.reveal-up:not(.is-visible)').forEach((el) => el.classList.add('is-visible'));
    updateScrollSpy(window.scrollY || 0);
  }

  let cacheTimer = null;
  function scheduleCacheRebuild() {
    if (cacheTimer) clearTimeout(cacheTimer);
    cacheTimer = setTimeout(() => {
      rebuildSceneCache();
      wakeRenderLoop();
    }, 60);
  }
  requestSceneCacheRebuild = scheduleCacheRebuild;

  function clearAllTransforms() {
    stageActors.forEach((a) => {
      a.el.style.transform = '';
      a.el.style.opacity = '';
    });
    contentActors.forEach((a) => {
      a.el.style.transform = '';
      a.el.style.opacity = '';
    });
    cinemaWindows.forEach((w) => {
      w.el.style.transform = '';
      if (w.photoEl) w.photoEl.style.transform = '';
    });
    if (tpCloudLeft) {
      tpCloudLeft.style.transform = '';
      tpCloudLeft.style.opacity = '';
    }
    if (tpCloudRight) {
      tpCloudRight.style.transform = '';
      tpCloudRight.style.opacity = '';
    }
    if (perspectiveGridEl) perspectiveGridEl.style.transform = '';
    if (marqueeTrackEl?.parentElement) marqueeTrackEl.parentElement.style.transform = '';
  }

  function syncParallaxToggleUI() {
    document.body.classList.toggle('no-parallax', !parallaxEnabled);
    document.documentElement.setAttribute('data-parallax-state', parallaxEnabled ? 'on' : 'off');
    if (toggleBtn) {
      toggleBtn.textContent = parallaxEnabled ? 'Parallax Motion: ON' : 'Parallax Motion: OFF';
    }
    if (!parallaxEnabled) {
      clearAllTransforms();
    } else {
      rebuildSceneCache();
      wakeRenderLoop();
    }
  }

  // Desktop fine-pointer 3D card hover tilt + holographic glare; zeroed immediately on pointerdown/touch!
  document.addEventListener(
    'pointerdown',
    () => {
      if (hoveredActor) {
        hoveredActor.targetTiltX = 0;
        hoveredActor.targetTiltY = 0;
        hoveredActor.targetLiftZ = 0;
        hoveredActor.hoverTiltX = 0;
        hoveredActor.hoverTiltY = 0;
        hoveredActor.hoverLiftZ = 0;
        wakeRenderLoop();
      }
    },
    { passive: true }
  );

  document.addEventListener(
    'pointermove',
    (e) => {
      if (!parallaxEnabled || e.pointerType === 'touch') return;
      sharedScrollState.mouseX = (e.clientX / Math.max(1, sharedScrollState.vw) - 0.5) * 2;
      sharedScrollState.mouseY = (e.clientY / Math.max(1, sharedScrollState.vh) - 0.5) * 2;

      if (sharedScrollState.vw > 768) {
        const cardEl = e.target.closest?.('.tilt-3d-surface');
        const nextActor = cardEl ? actorMap.get(cardEl) : null;
        if (hoveredActor && hoveredActor !== nextActor) {
          hoveredActor.targetTiltX = 0;
          hoveredActor.targetTiltY = 0;
          hoveredActor.targetLiftZ = 0;
          hoveredActor = null;
        }
        if (nextActor) {
          hoveredActor = nextActor;
          const rect = cardEl.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
          const relY = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
          nextActor.targetTiltX = -relY * nextActor.maxHoverDeg;
          nextActor.targetTiltY = relX * nextActor.maxHoverDeg;
          nextActor.targetLiftZ = 10;
          cardEl.style.setProperty('--spot-x', `${(e.clientX - rect.left).toFixed(0)}px`);
          cardEl.style.setProperty('--spot-y', `${(e.clientY - rect.top).toFixed(0)}px`);
        }
      }
      wakeRenderLoop();
    },
    { passive: true }
  );

  document.addEventListener(
    'pointerleave',
    () => {
      sharedScrollState.mouseX = 0;
      sharedScrollState.mouseY = 0;
      if (hoveredActor) {
        hoveredActor.targetTiltX = 0;
        hoveredActor.targetTiltY = 0;
        hoveredActor.targetLiftZ = 0;
        hoveredActor = null;
      }
      wakeRenderLoop();
    },
    { passive: true }
  );

  let loopRunning = false;

  // Touch-safe deadzone helper: returns 0 inside central reading/tap band (|norm| <= 0.22),
  // ramping smoothly to +/-1 near top & bottom viewport edges!
  function deadzone(norm) {
    const abs = Math.abs(norm);
    if (abs <= 0.22) return 0;
    const rem = Math.min(1, (abs - 0.22) / 0.78);
    return norm < 0 ? -rem : rem;
  }

  function tick3DScene() {
    if (!parallaxEnabled || document.body.classList.contains('no-parallax')) {
      loopRunning = false;
      return;
    }

    const isTouch = document.documentElement.classList.contains('is-touch');
    const prevSmooth = sharedScrollState.smoothY;
    // Touch screens track scrollY immediately (zero post-scroll button drift); desktop gets silky 0.22 glide
    const yLerp = isTouch ? 0.72 : 0.22;
    sharedScrollState.smoothY += (sharedScrollState.targetY - sharedScrollState.smoothY) * yLerp;
    sharedScrollState.smoothMouseX += (sharedScrollState.mouseX - sharedScrollState.smoothMouseX) * 0.12;
    sharedScrollState.smoothMouseY += (sharedScrollState.mouseY - sharedScrollState.smoothMouseY) * 0.12;

    const frameDelta = sharedScrollState.smoothY - prevSmooth;
    sharedScrollState.velocity = Math.max(-24, Math.min(24, sharedScrollState.velocity * 0.8 + frameDelta * 0.32));

    if (progressBar) {
      const pct = Math.min(100, Math.max(0, (sharedScrollState.smoothY / sharedScrollState.maxScroll) * 100));
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }

    const sy = sharedScrollState.smoothY;
    const vh = sharedScrollState.vh;
    const vw = sharedScrollState.vw;
    const isMobile = vw <= 768;
    const mx = sharedScrollState.smoothMouseX;
    const my = sharedScrollState.smoothMouseY;
    const vel = sharedScrollState.velocity;

    // 1. 3D Perspective Horizon Floor Grid
    if (perspectiveGridEl) {
      const gridY = ((sy * 0.54) % 56).toFixed(1);
      const gridX = (mx * -16).toFixed(1);
      const gridPitch = (72 - Math.max(-3.5, Math.min(3.5, vel * 0.12))).toFixed(2);
      perspectiveGridEl.style.transform = `rotateX(${gridPitch}deg) translate3d(${gridX}px, ${gridY}px, 0)`;
    }

    // 2. Partner Marquee Subtle Velocity Pitch
    if (marqueeTrackEl?.parentElement) {
      const stripTilt = isMobile ? 0 : Math.max(-4.5, Math.min(4.5, vel * 0.18));
      marqueeTrackEl.parentElement.style.transform =
        stripTilt === 0 ? '' : `perspective(900px) rotateX(${stripTilt.toFixed(2)}deg)`;
    }

    const halfVh = vh * 0.5;
    const invSpan = 1 / Math.max(260, vh * 0.56);
    const minVis = sy - 260;
    const maxVis = sy + vh + 260;

    // 3. Background Layers + MODE 5: Atmospheric Drift on Panoramic Banners (lateral + vertical drift)
    for (let i = 0, len = stageActors.length; i < len; i++) {
      const s = stageActors[i];
      if (s.section && !visibleSections.has(s.section)) continue;
      if (s.bottom < minVis || s.top > maxVis) continue;

      const centerDelta = s.centerY - sy - halfVh;
      const speed = s.speed * (isMobile ? 0.55 : 1);
      const scrollYOffset = Math.max(-105, Math.min(105, -centerDelta * speed));
      // Atmospheric-drift banners also drift laterally relative to scroll!
      const lateralScrollX = s.isAtmosphericBanner
        ? Math.max(-65, Math.min(65, centerDelta * speed * (isMobile ? 0.35 : 0.65)))
        : 0;
      const mouseXOffset = (isMobile ? mx * s.mouseDepth * 0.25 : mx * s.mouseDepth) + lateralScrollX;
      const mouseYOffset = isMobile ? 0 : my * s.mouseDepth * 0.5;
      s.el.style.transform = `translate3d(${mouseXOffset.toFixed(1)}px, ${(scrollYOffset + mouseYOffset).toFixed(1)}px, 0)`;
    }

    // Hero scroll-out progress (0 at top, -> 1 as Hero scrolls out above viewport)
    const heroScrollOut = Math.min(1, Math.max(0, (sy - heroBox.top) / Math.max(320, heroBox.height * 0.85)));

    // 3B. TinyPod Hero Parting Clouds (part outward left/right & fade on scroll-out)
    if (tpCloudLeft && tpCloudRight && sy < heroBox.top + heroBox.height + 240) {
      const cloudShift = heroScrollOut * (isMobile ? 75 : 165);
      const cloudLift = heroScrollOut * -28;
      const cloudOp = Math.max(0, 1 - heroScrollOut * 1.15).toFixed(2);
      tpCloudLeft.style.transform = `translate3d(${(-cloudShift).toFixed(1)}px, ${cloudLift.toFixed(1)}px, 0)`;
      tpCloudRight.style.transform = `translate3d(${cloudShift.toFixed(1)}px, ${cloudLift.toFixed(1)}px, 0)`;
      tpCloudLeft.style.opacity = cloudOp;
      tpCloudRight.style.opacity = cloudOp;
    }

    // 3C. TinyPod Expanding Rounded Cinema-Frame Windows (.parallax-window) + Counter-Zoom Photo
    for (let i = 0; i < cinemaWindows.length; i++) {
      const w = cinemaWindows[i];
      if (w.bottom < minVis || w.top > maxVis) continue;
      const wNorm = Math.max(-1, Math.min(1, (w.centerY - sy - halfVh) / Math.max(280, vh * 0.62)));
      const wBell = 1 - wNorm * wNorm;
      const minScale = isMobile ? 0.93 : 0.89;
      const winScale = minScale + (1 - minScale) * wBell;
      w.el.style.transform = `scale3d(${winScale.toFixed(3)}, ${winScale.toFixed(3)}, 1)`;
      if (w.photoEl) {
        const photoScale = 1.14 - wBell * 0.11;
        const photoY = -wNorm * (isMobile ? 22 : 42);
        w.photoEl.style.transform = `translate3d(0px, ${photoY.toFixed(1)}px, 0px) scale3d(${photoScale.toFixed(3)}, ${photoScale.toFixed(3)}, 1)`;
      }
    }

    // 3D. Tactile Click-Wheel Progressive Focus on Steps & Bento Cards
    const focusProbe = sy + vh * 0.48;
    if (wheelStepItems.length) {
      let bestIdx = -1;
      let bestDist = vh * 0.46;
      for (let i = 0; i < wheelStepItems.length; i++) {
        const d = Math.abs(wheelStepItems[i].centerY - focusProbe);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      if (bestIdx !== activeWheelStep) {
        activeWheelStep = bestIdx;
        for (let i = 0; i < wheelStepItems.length; i++) {
          wheelStepItems[i].el.classList.toggle('is-wheel-active', i === bestIdx);
        }
      }
    }
    if (wheelSdgItems.length) {
      let bestIdx = -1;
      let bestDist = vh * 0.46;
      for (let i = 0; i < wheelSdgItems.length; i++) {
        const d = Math.abs(wheelSdgItems[i].centerY - focusProbe);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      if (bestIdx !== activeWheelSdg) {
        activeWheelSdg = bestIdx;
        for (let i = 0; i < wheelSdgItems.length; i++) {
          wheelSdgItems[i].el.classList.toggle('is-wheel-active', i === bestIdx);
        }
      }
    }

    // 4. Multi-Style 6-Mode Foreground Section Actors (IntersectionObserver-gated!)
    let hoverSettling = false;
    for (let i = 0, len = contentActors.length; i < len; i++) {
      const a = contentActors[i];

      if (a.isCard && !isMobile) {
        const dtx = a.targetTiltX - a.hoverTiltX;
        const dty = a.targetTiltY - a.hoverTiltY;
        const dlz = a.targetLiftZ - a.hoverLiftZ;
        if (Math.abs(dtx) > 0.04 || Math.abs(dty) > 0.04 || Math.abs(dlz) > 0.08) {
          a.hoverTiltX += dtx * 0.2;
          a.hoverTiltY += dty * 0.2;
          a.hoverLiftZ += dlz * 0.2;
          hoverSettling = true;
        } else {
          a.hoverTiltX = a.targetTiltX;
          a.hoverTiltY = a.targetTiltY;
          a.hoverLiftZ = a.targetLiftZ;
        }
      }

      if (a.section && !visibleSections.has(a.section)) continue;
      if (a.bottom < minVis || a.top > maxVis) continue;

      const rawNorm = (a.centerY - sy - halfVh) * invSpan;
      const normY = rawNorm < -1.15 ? -1.15 : rawNorm > 1.15 ? 1.15 : rawNorm;
      const dz = deadzone(normY); // 0 in center reading/touch band!
      const absDz = Math.abs(dz);
      const mobScale = isMobile ? 0.38 : 1;

      switch (a.mode) {
        case 'hero-depth': {
          // Multi-layer vertical translate3d + subtle scale/opacity fade on Hero scroll-out
          if (a.fadeOut) {
            const ty = sy * a.speed * (isMobile ? 0.45 : 1);
            const sc = 1 - heroScrollOut * (isMobile ? 0.025 : 0.045);
            const op = Math.max(0.32, 1 - heroScrollOut * 0.68);
            a.el.style.transform = `translate3d(0px, ${ty.toFixed(1)}px, 0px) scale3d(${sc.toFixed(3)}, ${sc.toFixed(3)}, 1)`;
            a.el.style.opacity = op.toFixed(2);
          } else {
            const ty = -dz * 18 * mobScale;
            a.el.style.transform = ty === 0 ? '' : `translate3d(0px, ${ty.toFixed(1)}px, 0px)`;
          }
          break;
        }

        case 'isometric-tilt': {
          // 3D Isometric Tilt on entry/exit + responsive hover tilt (locks to 0deg in tap zone on mobile)
          const isoRx = -dz * 11 * mobScale + (isMobile ? 0 : a.hoverTiltX);
          const isoRy = a.colNorm * dz * -9 * (isMobile ? 0 : 1) + (isMobile ? 0 : a.hoverTiltY);
          const isoTy = dz * 26 * mobScale - (isMobile ? 0 : a.hoverLiftZ * 0.25);
          const isoTz = isMobile ? 0 : -absDz * 24 + a.hoverLiftZ;
          if (isoRx === 0 && isoRy === 0 && isoTy === 0 && isoTz === 0) {
            a.el.style.transform = '';
          } else {
            a.el.style.transform = `perspective(1100px) translate3d(0px, ${isoTy.toFixed(1)}px, ${isoTz.toFixed(1)}px) rotateX(${isoRx.toFixed(2)}deg) rotateY(${isoRy.toFixed(2)}deg)`;
          }
          break;
        }

        case 'staggered-planes': {
          // Opposite/companion cards glide upward on staggered offset speed planes while form stays anchored
          const planeMul = 1 + (a.idx % 3) * 0.42;
          const glideY = dz > 0 ? dz * 44 * planeMul * mobScale : dz * 16 * planeMul * mobScale;
          const rx = isMobile ? 0 : a.hoverTiltX;
          const ry = isMobile ? 0 : a.hoverTiltY;
          const lz = isMobile ? 0 : a.hoverLiftZ;
          if (glideY === 0 && rx === 0 && ry === 0 && lz === 0) {
            a.el.style.transform = '';
          } else {
            a.el.style.transform = `perspective(1050px) translate3d(0px, ${(glideY - lz * 0.25).toFixed(1)}px, ${lz.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
          }
          break;
        }

        case 'z-focus-zoom': {
          // Scale & bring focal nodes forward along Z-axis as section enters center focus
          const zDepth = isMobile ? 0 : -absDz * 56 + a.hoverLiftZ;
          const sc = 1 - absDz * (isMobile ? 0.045 : 0.085);
          const ty = dz * 20 * mobScale - (isMobile ? 0 : a.hoverLiftZ * 0.25);
          const rx = isMobile ? 0 : a.hoverTiltX;
          const ry = isMobile ? 0 : a.hoverTiltY;
          const op = 1 - absDz * 0.22;
          a.el.style.opacity = op.toFixed(2);
          if (zDepth === 0 && sc === 1 && ty === 0 && rx === 0 && ry === 0) {
            a.el.style.transform = '';
          } else {
            a.el.style.transform = `perspective(1050px) translate3d(0px, ${ty.toFixed(1)}px, ${zDepth.toFixed(1)}px) scale3d(${sc.toFixed(3)}, ${sc.toFixed(3)}, 1) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
          }
          break;
        }

        case 'perspective-deck': {
          // Cards unstack with 3D perspective depth (rotateX + staggered translateY) & row z-index overlap
          const colStagger = 1 + a.colIdx * 0.22;
          const deckY = dz > 0 ? dz * 38 * colStagger * mobScale : dz * 14 * mobScale;
          const deckRx = (dz > 0 ? -dz * 10 * mobScale : 0) + (isMobile ? 0 : a.hoverTiltX);
          const deckRy = isMobile ? 0 : a.hoverTiltY;
          const deckZ = isMobile ? 0 : (dz > 0 ? -dz * 30 : 0) + a.hoverLiftZ;
          if (deckY === 0 && deckRx === 0 && deckRy === 0 && deckZ === 0) {
            a.el.style.transform = '';
          } else {
            a.el.style.transform = `perspective(1050px) translate3d(0px, ${(deckY - deckZ * 0.2).toFixed(1)}px, ${deckZ.toFixed(1)}px) rotateX(${deckRx.toFixed(2)}deg) rotateY(${deckRy.toFixed(2)}deg)`;
          }
          break;
        }
      }
    }

    const scrollRemaining = Math.abs(sharedScrollState.targetY - sharedScrollState.smoothY);
    const mouseRemaining =
      Math.abs(sharedScrollState.mouseX - sharedScrollState.smoothMouseX) +
      Math.abs(sharedScrollState.mouseY - sharedScrollState.smoothMouseY);

    if (scrollRemaining > 0.08 || mouseRemaining > 0.003 || Math.abs(vel) > 0.08 || hoverSettling) {
      window.requestAnimationFrame(tick3DScene);
    } else {
      sharedScrollState.smoothY = sharedScrollState.targetY;
      sharedScrollState.velocity = 0;
      loopRunning = false;
    }
  }

  function wakeRenderLoop() {
    if (!parallaxEnabled || document.body.classList.contains('no-parallax') || loopRunning) return;
    loopRunning = true;
    window.requestAnimationFrame(tick3DScene);
  }

  window.addEventListener(
    'scroll',
    () => {
      const curY = window.scrollY || window.pageYOffset || 0;
      sharedScrollState.targetY = curY;
      updateScrollSpy(curY);
      if ((!parallaxEnabled || document.body.classList.contains('no-parallax')) && progressBar) {
        const pct = Math.min(100, Math.max(0, (curY / sharedScrollState.maxScroll) * 100));
        progressBar.style.width = `${pct.toFixed(2)}%`;
      }
      wakeRenderLoop();
    },
    { passive: true }
  );

  window.addEventListener('resize', scheduleCacheRebuild, { passive: true });

  if ('ResizeObserver' in window) {
    new ResizeObserver(scheduleCacheRebuild).observe(document.body);
  }

  ['product-grid', 'ai-recommendations-grid'].forEach((id) => {
    const gridEl = document.getElementById(id);
    if (gridEl) {
      new MutationObserver(scheduleCacheRebuild).observe(gridEl, { childList: true });
    }
  });

  if (document.fonts?.ready) {
    document.fonts.ready.then(scheduleCacheRebuild);
  }

  toggleBtn?.addEventListener('click', () => {
    parallaxEnabled = !parallaxEnabled;
    localStorage.setItem(PARALLAX_STORAGE_KEY, String(parallaxEnabled));
    syncParallaxToggleUI();
    showToast(parallaxEnabled ? '60fps 3D Parallax Enabled' : 'Parallax Motion Paused');
  });

  sharedScrollState.targetY = sharedScrollState.smoothY = window.scrollY || 0;
  rebuildSceneCache();
  syncParallaxToggleUI();
}

/* ============================================================================
   MODULE 10: LIVE UMSKAL STOREFRONT ATMOSPHERE & COUNTERS
   ============================================================================ */
function initLiveStorefrontDynamics() {
  const siteHeader = document.getElementById('main-header');
  let headerScrolled = false;
  const syncHeaderElevation = () => {
    const next = (window.scrollY || 0) > 18;
    if (next !== headerScrolled) {
      headerScrolled = next;
      siteHeader?.classList.toggle('is-scrolled', next);
    }
  };
  window.addEventListener('scroll', syncHeaderElevation, { passive: true });
  syncHeaderElevation();

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
  if (!prefersReduced) {
    const co2El = document.getElementById('campus-total-co2');
    const itemsEl = document.getElementById('campus-total-items');
    const savingsEl = document.getElementById('campus-total-savings');
    const duration = 1250;
    const startTime = performance.now();

    const tickCounters = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);

      if (co2El) {
        co2El.textContent = `${(state.campusStats.co2 * eased).toLocaleString('en-MY', {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1
        })} kg`;
      }
      if (itemsEl) {
        itemsEl.textContent = Math.round(state.campusStats.items * eased).toLocaleString('en-MY');
      }
      if (savingsEl) {
        savingsEl.textContent = `RM ${Math.round(state.campusStats.savings * eased).toLocaleString('en-MY')}`;
      }

      if (progress < 1) {
        requestAnimationFrame(tickCounters);
      } else {
        updateCampusStatsUI();
      }
    };
    requestAnimationFrame(tickCounters);
  }

  // Live UMSKAL Campus Activity Feed (Strictly UMSKAL Hubs & Programmes)
  const activityEl = document.getElementById('live-activity-text');
  const feedEvents = [
    '<strong>Menara UMSKAL Locker:</strong> Hafiz (HC13) reserved E-Commerce Systems Pack, <em>4.2 kg CO₂e saved</em>',
    '<strong>Anjung Siswa Hub:</strong> Alicia (HC12) collected Sungai Pagar Shoreline Tote, <em>18 Bottles Saved</em>',
    '<strong>Dewan Utama Atrium:</strong> Danial (HE19) reserved Corporate Pitching Blazer, <em>5.7 kg CO₂e saved</em>',
    '<strong>KK Alpha and Beta Hub:</strong> Farah (BG22) listed SIRIM Multi Cooker, <em>RM 39</em>',
    '<strong>Perpustakaan UMSKAL:</strong> Syafiq (HC13) matched 3 Item UMSKAL AI Kit, <em>Saved RM 114</em>'
  ];

  if (activityEl && !prefersReduced) {
    let idx = 0;
    setInterval(() => {
      if (document.body.classList.contains('no-parallax')) return;
      activityEl.classList.add('is-switching');
      setTimeout(() => {
        idx = (idx + 1) % feedEvents.length;
        activityEl.innerHTML = feedEvents[idx];
        activityEl.classList.remove('is-switching');
      }, 260);
    }, 5200);
  }
}

/* ============================================================================
   MODULE 11: 60FPS GPU CANVAS 8-SECTION PARALLAX TRANSITION WORLD ENGINE
   - Renders 8 distinct section worlds (#hero through #contact) with 3-plane
     differential parallax transitions (far 0.34x, mid 0.72x, near 1.16x)
   - Responds continuously to every scroll pixel, scroll velocity, and pointer/gyro
   - Zero :root style invalidation, zero Gaussian blur repaints, zero DOM layout reads
   ============================================================================ */
function initScrollMorphingBackground() {
  const canvas = document.getElementById('biome-particle-canvas');
  const orbEl = document.getElementById('bg-celestial-orb');
  const gridEl = document.getElementById('bg-perspective-grid');
  const islandsEl = document.getElementById('bg-horizon-islands');
  const mountainsEl = document.getElementById('bg-horizon-mountains');
  const campusLightsEl = document.getElementById('bg-campus-lights');
  const canopyEl = document.getElementById('bg-horizon-canopy');
  const wavesEl = document.getElementById('bg-horizon-waves');
  const shimmerEl = document.getElementById('bg-sea-shimmer');
  const foreEl = document.getElementById('bg-horizon-fore');
  const hudStepEl = document.getElementById('biome-hud-step');
  const hudTitleEl = document.getElementById('biome-hud-title');
  const hudDots = Array.from(document.querySelectorAll('.biome-dot'));

  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  document.documentElement.classList.add('canvas-biome-active');

  // horizons: [islands, campus, canopy, waves, fore, campusLights, seaShimmer]
  const BIOME_CHAPTERS = [
    {
      selector: '#hero',
      title: 'Menara UMSKAL Sunrise',
      scene: 'sunrise',
      mode: 'pollen',
      gridAlpha: 0.36,
      horizons: [0.68, 0.82, 0.32, 0.4, 0.48, 0.0, 0.42],
      light: {
        sky1: [194, 224, 255],
        sky2: [236, 246, 255],
        sky3: [255, 255, 255],
        ribbon1: [56, 189, 248, 0.18],
        ribbon2: [16, 185, 129, 0.14],
        accent: [14, 165, 233],
        accent2: [16, 185, 129],
        farCol: [59, 130, 246, 0.1],
        midCol: [15, 41, 74, 0.13],
        canopyCol: [5, 150, 105, 0.12],
        seaCol: [14, 165, 233, 0.13],
        foreCol: [15, 41, 74, 0.12],
        particle: [14, 165, 233]
      },
      dark: {
        sky1: [7, 13, 26],
        sky2: [12, 24, 46],
        sky3: [15, 23, 42],
        ribbon1: [56, 189, 248, 0.18],
        ribbon2: [16, 185, 129, 0.16],
        accent: [56, 189, 248],
        accent2: [52, 211, 153],
        farCol: [96, 165, 250, 0.14],
        midCol: [30, 58, 108, 0.32],
        canopyCol: [16, 185, 129, 0.2],
        seaCol: [14, 116, 144, 0.26],
        foreCol: [6, 12, 26, 0.46],
        particle: [56, 189, 248]
      }
    },
    {
      selector: '#ai-recommender',
      title: 'FCI Neural Aurora',
      scene: 'neural',
      mode: 'neural',
      gridAlpha: 0.56,
      horizons: [0.5, 0.56, 0.38, 0.14, 0.34, 0.2, 0.08],
      light: {
        sky1: [235, 240, 255],
        sky2: [246, 248, 255],
        sky3: [255, 255, 255],
        ribbon1: [99, 102, 241, 0.16],
        ribbon2: [16, 185, 129, 0.13],
        accent: [99, 102, 241],
        accent2: [16, 185, 129],
        farCol: [99, 102, 241, 0.1],
        midCol: [49, 46, 129, 0.13],
        canopyCol: [16, 185, 129, 0.11],
        seaCol: [56, 189, 248, 0.1],
        foreCol: [30, 27, 75, 0.12],
        particle: [99, 102, 241]
      },
      dark: {
        sky1: [9, 11, 28],
        sky2: [18, 18, 48],
        sky3: [11, 24, 36],
        ribbon1: [99, 102, 241, 0.22],
        ribbon2: [45, 212, 191, 0.16],
        accent: [129, 140, 248],
        accent2: [45, 212, 191],
        farCol: [129, 140, 248, 0.16],
        midCol: [49, 46, 129, 0.32],
        canopyCol: [20, 184, 166, 0.18],
        seaCol: [14, 116, 144, 0.2],
        foreCol: [8, 10, 26, 0.46],
        particle: [165, 180, 252]
      }
    },
    {
      selector: '#marketplace',
      title: 'UMSKAL Green Canopy',
      scene: 'canopy',
      mode: 'spores',
      gridAlpha: 0.34,
      horizons: [0.56, 0.26, 0.76, 0.24, 0.64, 0.0, 0.16],
      light: {
        sky1: [234, 249, 242],
        sky2: [246, 253, 249],
        sky3: [255, 255, 255],
        ribbon1: [16, 185, 129, 0.16],
        ribbon2: [132, 204, 22, 0.12],
        accent: [5, 150, 105],
        accent2: [101, 163, 13],
        farCol: [16, 185, 129, 0.1],
        midCol: [6, 95, 70, 0.12],
        canopyCol: [5, 150, 105, 0.16],
        seaCol: [20, 184, 166, 0.11],
        foreCol: [6, 78, 59, 0.14],
        particle: [5, 150, 105]
      },
      dark: {
        sky1: [6, 18, 18],
        sky2: [9, 32, 28],
        sky3: [12, 28, 24],
        ribbon1: [16, 185, 129, 0.2],
        ribbon2: [132, 204, 22, 0.14],
        accent: [52, 211, 153],
        accent2: [163, 230, 53],
        farCol: [52, 211, 153, 0.14],
        midCol: [6, 78, 59, 0.3],
        canopyCol: [16, 185, 129, 0.24],
        seaCol: [13, 148, 136, 0.2],
        foreCol: [4, 16, 14, 0.48],
        particle: [52, 211, 153]
      }
    },
    {
      selector: '#sdg-impact',
      title: 'Sungai Pagar Sea',
      scene: 'ocean',
      mode: 'bubbles',
      gridAlpha: 0.3,
      horizons: [0.62, 0.12, 0.22, 0.78, 0.48, 0.0, 0.68],
      light: {
        sky1: [228, 245, 255],
        sky2: [244, 251, 255],
        sky3: [255, 255, 255],
        ribbon1: [6, 182, 212, 0.16],
        ribbon2: [20, 184, 166, 0.14],
        accent: [2, 132, 199],
        accent2: [13, 148, 136],
        farCol: [14, 165, 233, 0.1],
        midCol: [3, 105, 161, 0.11],
        canopyCol: [13, 148, 136, 0.12],
        seaCol: [2, 132, 199, 0.17],
        foreCol: [12, 74, 110, 0.13],
        particle: [2, 132, 199]
      },
      dark: {
        sky1: [5, 18, 34],
        sky2: [8, 34, 52],
        sky3: [9, 40, 48],
        ribbon1: [6, 182, 212, 0.2],
        ribbon2: [45, 212, 191, 0.18],
        accent: [56, 189, 248],
        accent2: [45, 212, 191],
        farCol: [56, 189, 248, 0.16],
        midCol: [12, 74, 110, 0.28],
        canopyCol: [15, 118, 110, 0.2],
        seaCol: [14, 165, 233, 0.3],
        foreCol: [4, 16, 30, 0.48],
        particle: [103, 232, 249]
      }
    },
    {
      selector: '#how-it-works',
      title: 'Pantai Sunset',
      scene: 'sunset',
      mode: 'embers',
      gridAlpha: 0.38,
      horizons: [0.68, 0.48, 0.28, 0.72, 0.58, 0.48, 0.76],
      light: {
        sky1: [255, 239, 224],
        sky2: [255, 248, 242],
        sky3: [255, 255, 255],
        ribbon1: [249, 115, 22, 0.15],
        ribbon2: [244, 63, 94, 0.12],
        accent: [234, 88, 12],
        accent2: [225, 29, 72],
        farCol: [244, 63, 94, 0.1],
        midCol: [154, 52, 18, 0.12],
        canopyCol: [124, 45, 18, 0.11],
        seaCol: [234, 88, 12, 0.14],
        foreCol: [67, 20, 7, 0.13],
        particle: [234, 88, 12]
      },
      dark: {
        sky1: [22, 10, 28],
        sky2: [46, 18, 36],
        sky3: [58, 28, 18],
        ribbon1: [249, 115, 22, 0.2],
        ribbon2: [244, 63, 94, 0.18],
        accent: [251, 146, 60],
        accent2: [251, 113, 133],
        farCol: [251, 113, 133, 0.16],
        midCol: [76, 29, 59, 0.34],
        canopyCol: [88, 28, 45, 0.26],
        seaCol: [194, 65, 12, 0.26],
        foreCol: [18, 8, 22, 0.5],
        particle: [251, 146, 60]
      }
    },
    {
      selector: '#campus-voices',
      title: 'Starlit Hostels',
      scene: 'starlit',
      mode: 'fireflies',
      gridAlpha: 0.44,
      horizons: [0.54, 0.68, 0.64, 0.24, 0.62, 0.78, 0.28],
      light: {
        sky1: [235, 241, 255],
        sky2: [246, 249, 255],
        sky3: [255, 255, 255],
        ribbon1: [59, 130, 246, 0.15],
        ribbon2: [16, 185, 129, 0.14],
        accent: [59, 130, 246],
        accent2: [16, 185, 129],
        farCol: [79, 70, 229, 0.1],
        midCol: [30, 41, 89, 0.14],
        canopyCol: [15, 118, 110, 0.12],
        seaCol: [37, 99, 235, 0.11],
        foreCol: [15, 23, 42, 0.13],
        particle: [16, 185, 129]
      },
      dark: {
        sky1: [6, 10, 24],
        sky2: [12, 20, 42],
        sky3: [10, 28, 34],
        ribbon1: [52, 211, 153, 0.18],
        ribbon2: [99, 102, 241, 0.18],
        accent: [96, 165, 250],
        accent2: [52, 211, 153],
        farCol: [99, 102, 241, 0.16],
        midCol: [23, 37, 84, 0.36],
        canopyCol: [17, 94, 89, 0.26],
        seaCol: [30, 58, 138, 0.24],
        foreCol: [4, 9, 20, 0.52],
        particle: [110, 231, 183]
      }
    },
    {
      selector: '#about',
      title: 'UMSKAL Circular Orbit',
      scene: 'orbit',
      mode: 'pollen',
      gridAlpha: 0.52,
      horizons: [0.6, 0.62, 0.38, 0.3, 0.44, 0.34, 0.26],
      light: {
        sky1: [236, 244, 253],
        sky2: [247, 250, 255],
        sky3: [255, 255, 255],
        ribbon1: [15, 41, 74, 0.1],
        ribbon2: [245, 158, 11, 0.14],
        accent: [16, 185, 129],
        accent2: [245, 158, 11],
        farCol: [37, 99, 235, 0.1],
        midCol: [15, 41, 74, 0.13],
        canopyCol: [5, 150, 105, 0.12],
        seaCol: [14, 165, 233, 0.11],
        foreCol: [15, 41, 74, 0.12],
        particle: [16, 185, 129]
      },
      dark: {
        sky1: [7, 15, 30],
        sky2: [13, 28, 50],
        sky3: [10, 34, 34],
        ribbon1: [56, 189, 248, 0.16],
        ribbon2: [245, 158, 11, 0.16],
        accent: [52, 211, 153],
        accent2: [251, 191, 36],
        farCol: [56, 189, 248, 0.15],
        midCol: [22, 48, 92, 0.34],
        canopyCol: [16, 185, 129, 0.22],
        seaCol: [14, 116, 144, 0.24],
        foreCol: [6, 12, 26, 0.48],
        particle: [251, 191, 36]
      }
    },
    {
      selector: '#contact',
      title: 'Labuan Signal Horizon',
      scene: 'signal',
      mode: 'neural',
      gridAlpha: 0.56,
      horizons: [0.58, 0.34, 0.32, 0.66, 0.54, 0.12, 0.56],
      light: {
        sky1: [232, 248, 245],
        sky2: [245, 252, 251],
        sky3: [255, 255, 255],
        ribbon1: [16, 185, 129, 0.16],
        ribbon2: [6, 182, 212, 0.14],
        accent: [16, 185, 129],
        accent2: [6, 182, 212],
        farCol: [6, 182, 212, 0.1],
        midCol: [6, 95, 70, 0.12],
        canopyCol: [16, 185, 129, 0.13],
        seaCol: [14, 165, 233, 0.15],
        foreCol: [15, 41, 74, 0.12],
        particle: [13, 148, 136]
      },
      dark: {
        sky1: [5, 18, 26],
        sky2: [8, 32, 44],
        sky3: [8, 38, 34],
        ribbon1: [16, 185, 129, 0.2],
        ribbon2: [6, 182, 212, 0.18],
        accent: [52, 211, 153],
        accent2: [56, 189, 248],
        farCol: [45, 212, 191, 0.16],
        midCol: [15, 76, 92, 0.3],
        canopyCol: [16, 185, 129, 0.22],
        seaCol: [6, 182, 212, 0.28],
        foreCol: [4, 14, 22, 0.48],
        particle: [45, 212, 191]
      }
    }
  ];

  hudDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const targetSel = dot.getAttribute('data-target');
      if (targetSel) {
        scrollToSectionExact(targetSel);
      }
    });
  });

  const lerp = (a, b, t) => a + (b - a) * t;
  const lerpArr = (arrA, arrB, t) => arrA.map((v, i) => lerp(v, arrB[i], t));
  const smoothstep = (t) => t * t * (3 - 2 * t);

  let width = (canvas.width = document.documentElement.clientWidth || window.innerWidth);
  let height = (canvas.height = document.documentElement.clientHeight || window.innerHeight);
  let chapterAnchors = [];

  function cacheChapterAnchors() {
    chapterAnchors = BIOME_CHAPTERS.map((ch) => {
      const el = document.querySelector(ch.selector);
      return el ? getUntransformedBox(el).top : 0;
    });
  }
  cacheChapterAnchors();

  const particleCount = width < 768 ? 34 : 68;
  const particles = Array.from({ length: particleCount }, () => {
    const z = 0.38 + Math.random() * 1.5;
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      z,
      r: (1.15 + Math.random() * 2.1) * z,
      vx: (Math.random() - 0.5) * 0.34 * z,
      vy: (-0.18 - Math.random() * 0.4) * z,
      phase: Math.random() * Math.PI * 2
    };
  });

  let pointerX = -9999;
  let pointerY = -9999;
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      pointerX = e.clientX;
      pointerY = e.clientY;
    },
    { passive: true }
  );

  window.addEventListener(
    'resize',
    () => {
      width = canvas.width = document.documentElement.clientWidth || window.innerWidth;
      height = canvas.height = document.documentElement.clientHeight || window.innerHeight;
      cacheChapterAnchors();
    },
    { passive: true }
  );

  if ('ResizeObserver' in window) {
    let anchorTimer = null;
    new ResizeObserver(() => {
      if (anchorTimer) clearTimeout(anchorTimer);
      anchorTimer = setTimeout(cacheChapterAnchors, 90);
    }).observe(document.body);
  }

  let activeChapterIdx = -1;
  let lastHorizonScroll = -9999;
  let forceHorizonSync = true;

  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    forceHorizonSync = true;
  });

  function computeBiomeScrollPosition(scrollY) {
    if (scrollY >= sharedScrollState.maxScroll - 48) {
      return { idx: BIOME_CHAPTERS.length - 1, t: 0 };
    }
    const probeY = scrollY + height * 0.38;
    if (!chapterAnchors.length || probeY <= chapterAnchors[0]) return { idx: 0, t: 0 };
    for (let i = 0; i < chapterAnchors.length - 1; i++) {
      const start = chapterAnchors[i];
      const end = Math.max(start + 1, chapterAnchors[i + 1]);
      if (probeY >= start && probeY <= end) {
        return { idx: i, t: Math.min(1, Math.max(0, (probeY - start) / (end - start))) };
      }
    }
    return { idx: BIOME_CHAPTERS.length - 1, t: 0 };
  }

  // Draws each section's signature 3-plane parallax backdrop (Far 0.34x, Mid 0.72x, Near 1.16x)
  // transitionShift: 0 = active center, -1 = scrolled past above, +1 = entering from below
  function drawSectionParallaxWorld(chapter, pal, weight, transitionShift, sy, vel, time, isDark, motionPaused) {
    if (weight <= 0.015) return;

    const mx = motionPaused ? 0 : sharedScrollState.smoothMouseX;
    const my = motionPaused ? 0 : sharedScrollState.smoothMouseY;
    const [ar, ag, ab] = pal.accent;
    const [br, bg, bb] = pal.accent2;
    const baseVis = isDark ? 0.26 : 0.17;
    const alpha = weight * baseVis;

    // 3 Parallax Depth Offsets for Section-to-Section Transitions + Continuous Scroll Reactivity
    const farY = transitionShift * height * 0.32 + my * -10;
    const farX = mx * -12;
    const midY = transitionShift * height * 0.68 + my * -18;
    const midX = mx * -22;
    const nearY = transitionShift * height * 1.14 + my * -28;
    const nearX = mx * -34;
    const depthScale = 1 - Math.abs(transitionShift) * 0.08;
    const tSec = motionPaused ? 0 : time * 0.001;
    const scrollPhase = sy * 0.0022;

    ctx.save();
    if (Math.abs(1 - depthScale) > 0.002) {
      ctx.translate(width * 0.5, height * 0.5);
      ctx.scale(depthScale, depthScale);
      ctx.translate(-width * 0.5, -height * 0.5);
    }

    switch (chapter.scene) {
      case 'sunrise': {
        // FAR PLANE: Rotating Menara UMSKAL Sunrise Crepuscular Rays
        const sunX = width * 0.72 + farX;
        const sunY = height * 0.34 + farY - (sy * 0.06) % (height * 0.22);
        const maxRay = Math.max(width, height) * 0.85;
        ctx.save();
        ctx.translate(sunX, sunY);
        ctx.rotate(scrollPhase * 0.45 + tSec * 0.06);
        for (let i = 0; i < 10; i++) {
          const ang = (i * Math.PI) / 5;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, maxRay, ang, ang + 0.14);
          ctx.closePath();
          ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * 0.38).toFixed(3)})`;
          ctx.fill();
        }
        ctx.restore();

        // MID PLANE: Menara UMSKAL Architectural Spire & Podium Backdrop
        const baseH = height * 0.84 + midY;
        const towerX = width * 0.72 + midX;
        ctx.fillStyle = `rgba(${br}, ${bg}, ${bb}, ${(alpha * 0.45).toFixed(3)})`;
        ctx.beginPath();
        ctx.rect(towerX - 38, baseH - height * 0.36, 76, height * 0.36);
        ctx.rect(towerX - 95, baseH - height * 0.14, 190, height * 0.14);
        ctx.moveTo(towerX - 44, baseH - height * 0.36);
        ctx.lineTo(towerX, baseH - height * 0.45);
        ctx.lineTo(towerX + 44, baseH - height * 0.36);
        ctx.fill();

        // NEAR PLANE: Drifting Coastal Morning Cloud Ribbons
        for (let c = 0; c < 3; c++) {
          const cx = ((width * (0.2 + c * 0.34) + sy * (0.14 + c * 0.05) + tSec * 14) % (width + 320)) - 160 + nearX;
          const cy = height * (0.24 + c * 0.18) + nearY;
          ctx.beginPath();
          ctx.ellipse(cx, cy, 150 + c * 35, 22 + c * 5, 0, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * 0.34).toFixed(3)})`;
          ctx.fill();
        }
        break;
      }

      case 'neural': {
        // FAR PLANE: 3D Tilted FCI Neural Telemetry Ellipses Driven by Scroll
        const cx = width * 0.5 + farX;
        const cy = height * 0.46 + farY;
        for (let ring = 0; ring < 3; ring++) {
          const rx = Math.min(width, height) * (0.24 + ring * 0.13);
          const ry = rx * 0.44;
          const rot = scrollPhase * (ring % 2 === 0 ? 0.8 : -0.65) + ring * 0.5 + tSec * 0.12;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rx, ry, rot, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * (0.85 - ring * 0.18)).toFixed(3)})`;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          // Orbiting telemetry node on each ellipse
          const nodeAng = scrollPhase * 1.6 + ring * 2.1 + tSec * 0.5;
          const nx = cx + Math.cos(nodeAng) * rx * Math.cos(rot) - Math.sin(nodeAng) * ry * Math.sin(rot);
          const ny = cy + Math.cos(nodeAng) * rx * Math.sin(rot) + Math.sin(nodeAng) * ry * Math.cos(rot);
          ctx.beginPath();
          ctx.arc(nx, ny, 4.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${br}, ${bg}, ${bb}, ${(alpha * 1.45).toFixed(3)})`;
          ctx.fill();
        }

        // MID PLANE: Floating Isometric Hexagons Responding to Scroll Offset
        for (let h = 0; h < 5; h++) {
          const hx = width * (0.14 + h * 0.18) + midX;
          const hy = height * (0.22 + ((h * 37) % 52) * 0.01) + midY + Math.sin(scrollPhase + h) * 28;
          const rad = 28 + (h % 3) * 14;
          ctx.beginPath();
          for (let v = 0; v < 6; v++) {
            const va = (v * Math.PI) / 3 + scrollPhase * 0.5;
            const px = hx + Math.cos(va) * rad;
            const py = hy + Math.sin(va) * rad;
            if (v === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.strokeStyle = `rgba(${br}, ${bg}, ${bb}, ${(alpha * 0.72).toFixed(3)})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        // NEAR PLANE: Scroll-Reactive Vertical Data Pulse Columns
        for (let col = 0; col < 6; col++) {
          const lx = width * (0.1 + col * 0.16) + nearX;
          const ly = ((sy * (0.45 + col * 0.08) + col * 140) % (height + 160)) - 80 + nearY * 0.35;
          ctx.beginPath();
          ctx.moveTo(lx, ly);
          ctx.lineTo(lx, ly + 56 + Math.abs(vel) * 1.8);
          ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * 0.65).toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        break;
      }

      case 'canopy': {
        // FAR PLANE: Diagonal Borneo Forest Sunbeams Shifting with Scroll
        for (let b = 0; b < 5; b++) {
          const bx = width * (0.08 + b * 0.21) + Math.sin(scrollPhase * 0.7 + b) * 42 + farX;
          ctx.beginPath();
          ctx.moveTo(bx, -30 + farY * 0.4);
          ctx.lineTo(bx + 75, -30 + farY * 0.4);
          ctx.lineTo(bx + width * 0.22 + 120, height + 30);
          ctx.lineTo(bx + width * 0.22, height + 30);
          ctx.closePath();
          ctx.fillStyle = `rgba(${br}, ${bg}, ${bb}, ${(alpha * 0.32).toFixed(3)})`;
          ctx.fill();
        }

        // MID PLANE: Multi-Ridge UMSKAL Botanical Canopy Hills
        for (let layer = 0; layer < 2; layer++) {
          const baseY = height * (0.68 + layer * 0.12) + midY * (0.75 + layer * 0.3);
          const phase = sy * (0.0018 + layer * 0.001) + layer * 1.7;
          ctx.beginPath();
          ctx.moveTo(-40, height + 80);
          for (let x = -40; x <= width + 60; x += 80) {
            const y = baseY + Math.sin(x * 0.0045 + phase) * 34 + Math.cos(x * 0.009 - phase) * 16;
            ctx.lineTo(x + midX * (layer + 1) * 0.5, y);
          }
          ctx.lineTo(width + 60, height + 80);
          ctx.closePath();
          ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * (0.34 + layer * 0.16)).toFixed(3)})`;
          ctx.fill();
        }

        // NEAR PLANE: Floating Eco-Diamond Botanical Prisms Rotating on Scroll
        for (let d = 0; d < 6; d++) {
          const dx = width * (0.12 + d * 0.15) + nearX;
          const dy = height * (0.2 + ((d * 29) % 55) * 0.01) + nearY + Math.cos(scrollPhase * 1.2 + d) * 32;
          const sz = 16 + (d % 3) * 8;
          ctx.save();
          ctx.translate(dx, dy);
          ctx.rotate(scrollPhase * 0.9 + d * 0.8 + tSec * 0.25);
          ctx.beginPath();
          ctx.moveTo(0, -sz);
          ctx.lineTo(sz * 0.68, 0);
          ctx.lineTo(0, sz);
          ctx.lineTo(-sz * 0.68, 0);
          ctx.closePath();
          ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * 0.88).toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        }
        break;
      }

      case 'ocean': {
        // FAR PLANE: Underwater Caustic Light Shafts
        for (let s = 0; s < 5; s++) {
          const sx = width * (0.14 + s * 0.18) + Math.sin(scrollPhase + s) * 35 + farX;
          ctx.beginPath();
          ctx.moveTo(sx - 24, farY * 0.3);
          ctx.lineTo(sx + 24, farY * 0.3);
          ctx.lineTo(sx + 85, height * 0.85);
          ctx.lineTo(sx - 55, height * 0.85);
          ctx.closePath();
          ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * 0.3).toFixed(3)})`;
          ctx.fill();
        }

        // MID PLANE: 3 Parallax South China Sea Wave Swells Driven by Scroll
        for (let w = 0; w < 3; w++) {
          const wyBase = height * (0.52 + w * 0.14) + midY * (0.65 + w * 0.28);
          const dir = w % 2 === 0 ? 1 : -1;
          const wPhase = sy * 0.0032 * dir + tSec * 0.7 * dir + w * 1.4;
          ctx.beginPath();
          for (let x = -40; x <= width + 60; x += 48) {
            const wy = wyBase + Math.sin(x * 0.006 + wPhase) * (22 + w * 6);
            if (x === -40) ctx.moveTo(x + midX * 0.5, wy);
            else ctx.lineTo(x + midX * 0.5, wy);
          }
          ctx.strokeStyle = `rgba(${br}, ${bg}, ${bb}, ${(alpha * (0.95 - w * 0.18)).toFixed(3)})`;
          ctx.lineWidth = 2.2 - w * 0.3;
          ctx.stroke();
        }

        // NEAR PLANE: Buoyant Multi-Depth Coastal Rings Rising with Scroll
        for (let b = 0; b < 7; b++) {
          const bx = width * (0.1 + b * 0.13) + Math.sin(scrollPhase + b * 1.7) * 24 + nearX;
          const by = height - (((sy * (0.38 + (b % 3) * 0.14) + b * 130) % (height + 120)) - 60) + nearY * 0.4;
          const brRad = 8 + (b % 4) * 6;
          ctx.beginPath();
          ctx.arc(bx, by, brRad, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * 0.82).toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        break;
      }

      case 'sunset': {
        // FAR PLANE: Pantai Sungai Pagar Setting Sun Disc & Concentric Dusk Halos
        const sunX = width * 0.5 + farX;
        const sunY = height * 0.44 + farY + Math.sin(scrollPhase * 0.5) * 26;
        const sunR = Math.min(width, height) * 0.16;
        for (let h = 2; h >= 0; h--) {
          ctx.beginPath();
          ctx.arc(sunX, sunY, sunR * (1 + h * 0.42), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * (0.38 - h * 0.1)).toFixed(3)})`;
          ctx.fill();
        }

        // MID PLANE: Labuan Offshore Island Headlands Flanking Sunset Horizon
        const horizonY = height * 0.64 + midY;
        ctx.fillStyle = `rgba(${br}, ${bg}, ${bb}, ${(alpha * 0.42).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(-30, horizonY + 90);
        ctx.quadraticCurveTo(width * 0.18 + midX, horizonY - 48, width * 0.42 + midX, horizonY + 22);
        ctx.lineTo(-30, horizonY + 90);
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(width + 30, horizonY + 90);
        ctx.quadraticCurveTo(width * 0.8 + midX, horizonY - 54, width * 0.56 + midX, horizonY + 24);
        ctx.lineTo(width + 30, horizonY + 90);
        ctx.fill();

        // NEAR PLANE: Shimmering Sunset Sea Reflection Bars Rippling on Scroll
        for (let rIdx = 0; rIdx < 8; rIdx++) {
          const ry = horizonY + 18 + rIdx * 18 + (nearY - midY) * 0.35;
          const spread = (1 - rIdx / 9) * (width * 0.22) + Math.sin(scrollPhase * 2.2 + rIdx) * 22;
          const rxShift = Math.cos(scrollPhase * 1.6 + rIdx * 0.9) * 18 + nearX * 0.6;
          ctx.beginPath();
          ctx.roundRect
            ? ctx.roundRect(sunX - spread * 0.5 + rxShift, ry, Math.max(24, spread), 4, 2)
            : ctx.rect(sunX - spread * 0.5 + rxShift, ry, Math.max(24, spread), 4);
          ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * (0.85 - rIdx * 0.08)).toFixed(3)})`;
          ctx.fill();
        }
        break;
      }

      case 'starlit': {
        // FAR PLANE: Crescent Moon Halo & Constellation Arcs
        const moonX = width * 0.78 + farX;
        const moonY = height * 0.24 + farY;
        ctx.beginPath();
        ctx.arc(moonX, moonY, 36, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * 0.9).toFixed(3)})`;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Scroll-reactive shooting star streaks
        for (let s = 0; s < 3; s++) {
          const prog = ((sy * 0.0025 + tSec * 0.22 + s * 0.37) % 1);
          const sx = width * (0.85 - prog * 0.65) + s * 70 + farX;
          const syPos = height * (0.12 + prog * 0.36) + s * 40 + farY * 0.5;
          ctx.beginPath();
          ctx.moveTo(sx, syPos);
          ctx.lineTo(sx + 48, syPos - 24);
          ctx.strokeStyle = `rgba(${br}, ${bg}, ${bb}, ${(alpha * (1 - Math.abs(prog - 0.5) * 2) * 1.2).toFixed(3)})`;
          ctx.lineWidth = 1.6;
          ctx.stroke();
        }

        // MID PLANE: Kolej Kediaman Alpha, Beta & Mutiara Skyline with Lit Windows
        const baseH = height * 0.86 + midY;
        const blocks = [
          { x: 0.14, w: 96, h: 130 },
          { x: 0.28, w: 112, h: 165 },
          { x: 0.68, w: 108, h: 150 },
          { x: 0.82, w: 92, h: 120 }
        ];
        blocks.forEach((blk, bi) => {
          const bx = width * blk.x - blk.w * 0.5 + midX;
          const by = baseH - blk.h;
          ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * 0.36).toFixed(3)})`;
          ctx.fillRect(bx, by, blk.w, blk.h);

          // Glowing student hostel windows
          ctx.fillStyle = `rgba(251, 191, 36, ${(alpha * 0.85).toFixed(3)})`;
          for (let row = 0; row < 4; row++) {
            for (let col = 0; col < 3; col++) {
              if ((row + col + bi) % 2 === 0) {
                ctx.fillRect(bx + 16 + col * 26, by + 18 + row * 26, 10, 8);
              }
            }
          }
        });

        // NEAR PLANE: Bioluminescent Firefly Halos
        for (let f = 0; f < 5; f++) {
          const fx = width * (0.18 + f * 0.16) + Math.sin(scrollPhase + f * 2) * 30 + nearX;
          const fy = height * (0.36 + (f % 3) * 0.14) + Math.cos(scrollPhase * 1.3 + f) * 24 + nearY;
          ctx.beginPath();
          ctx.arc(fx, fy, 12 + (f % 2) * 6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${br}, ${bg}, ${bb}, ${(alpha * 0.48).toFixed(3)})`;
          ctx.fill();
        }
        break;
      }

      case 'orbit': {
        // FAR & MID PLANES: Counter-Rotating UMSKAL Circular-Economy Astrolabe Rings Driven by Scroll
        const cx = width * 0.5 + farX;
        const cy = height * 0.5 + farY * 0.8;
        const baseR = Math.min(width, height) * 0.22;
        for (let rIdx = 0; rIdx < 3; rIdx++) {
          const rad = baseR * (0.75 + rIdx * 0.42);
          const dir = rIdx % 2 === 0 ? 1 : -1;
          const startAng = scrollPhase * 1.1 * dir + tSec * 0.18 * dir + rIdx;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, startAng, startAng + Math.PI * 1.45);
          ctx.strokeStyle =
            rIdx === 1
              ? `rgba(${br}, ${bg}, ${bb}, ${(alpha * 0.92).toFixed(3)})`
              : `rgba(${ar}, ${ag}, ${ab}, ${(alpha * 0.85).toFixed(3)})`;
          ctx.lineWidth = 2.2 - rIdx * 0.3;
          ctx.stroke();

          // Orbiting circular satellite badge node
          const satX = cx + Math.cos(startAng) * rad + (midX - farX) * 0.4;
          const satY = cy + Math.sin(startAng) * rad + (midY - farY) * 0.4;
          ctx.beginPath();
          ctx.arc(satX, satY, 6, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${br}, ${bg}, ${bb}, ${(alpha * 1.35).toFixed(3)})`;
          ctx.fill();
        }

        // NEAR PLANE: Floating Circular Loop Rings at Corners
        for (let k = 0; k < 4; k++) {
          const kx = width * (k < 2 ? 0.16 : 0.84) + nearX;
          const ky = height * (k % 2 === 0 ? 0.26 : 0.72) + nearY + Math.sin(scrollPhase + k) * 22;
          ctx.beginPath();
          ctx.arc(kx, ky, 22 + k * 4, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * 0.65).toFixed(3)})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        break;
      }

      case 'signal': {
        // FAR & MID PLANES: Expanding Concentric Labuan Signal Ripple Arcs from Horizon
        const originX = width * 0.5 + midX * 0.6;
        const originY = height * 0.88 + midY * 0.6;
        const maxRip = Math.max(width, height) * 0.78;
        const scrollPulse = ((sy * 0.35 + (motionPaused ? 0 : time * 0.045)) % 140) / 140;

        for (let rIdx = 0; rIdx < 5; rIdx++) {
          const norm = (rIdx + scrollPulse) / 5;
          const rad = norm * maxRip;
          const ripAlpha = alpha * (1 - norm) * 1.25;
          ctx.beginPath();
          ctx.arc(originX, originY, Math.max(8, rad), Math.PI * 1.06, Math.PI * 1.94);
          ctx.strokeStyle =
            rIdx % 2 === 0
              ? `rgba(${ar}, ${ag}, ${ab}, ${ripAlpha.toFixed(3)})`
              : `rgba(${br}, ${bg}, ${bb}, ${ripAlpha.toFixed(3)})`;
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        // NEAR PLANE: Ascending Signal Beacon Sparks
        for (let p = 0; p < 6; p++) {
          const px = width * (0.2 + p * 0.12) + nearX;
          const py = height - (((sy * 0.5 + p * 110) % (height * 0.85))) + nearY * 0.35;
          ctx.beginPath();
          ctx.moveTo(px, py - 10);
          ctx.lineTo(px + 6, py);
          ctx.lineTo(px, py + 10);
          ctx.lineTo(px - 6, py);
          ctx.closePath();
          ctx.fillStyle = `rgba(${ar}, ${ag}, ${ab}, ${(alpha * 0.78).toFixed(3)})`;
          ctx.fill();
        }
        break;
      }
    }

    ctx.restore();
  }

  function renderBiomeCanvas(time) {
    const motionPaused = document.body.classList.contains('no-parallax');
    const sy = motionPaused ? (window.scrollY || 0) : sharedScrollState.smoothY;
    const vel = motionPaused ? 0 : sharedScrollState.velocity;
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    const { idx, t } = computeBiomeScrollPosition(sy);
    const smoothT = smoothstep(t);
    const nextIdx = Math.min(BIOME_CHAPTERS.length - 1, idx + 1);
    const chA = BIOME_CHAPTERS[idx];
    const chB = BIOME_CHAPTERS[nextIdx];
    const palA = isDark ? chA.dark : chA.light;
    const palB = isDark ? chB.dark : chB.light;

    const sky1 = lerpArr(palA.sky1, palB.sky1, smoothT);
    const sky2 = lerpArr(palA.sky2, palB.sky2, smoothT);
    const sky3 = lerpArr(palA.sky3, palB.sky3, smoothT);
    const rib1 = lerpArr(palA.ribbon1, palB.ribbon1, smoothT);
    const rib2 = lerpArr(palA.ribbon2, palB.ribbon2, smoothT);
    const [r, g, b] = lerpArr(palA.particle, palB.particle, smoothT).map(Math.round);

    // 1. Hardware-accelerated 3-stop Biome Sky Fill on Canvas (tilts angle subtly with scroll!)
    const gradShiftX = width * (0.25 + Math.sin(sy * 0.0008) * 0.22);
    const skyGrad = ctx.createLinearGradient(0, 0, gradShiftX, height);
    skyGrad.addColorStop(0, `rgb(${sky1[0] | 0}, ${sky1[1] | 0}, ${sky1[2] | 0})`);
    skyGrad.addColorStop(0.52, `rgb(${sky2[0] | 0}, ${sky2[1] | 0}, ${sky2[2] | 0})`);
    skyGrad.addColorStop(1, `rgb(${sky3[0] | 0}, ${sky3[1] | 0}, ${sky3[2] | 0})`);
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // 2. Scroll-Parallaxed Volumetric Aurora Ribbons Drawn on Canvas
    const scrollAuroraShiftY = ((sy * 0.14) % (height * 0.45)) - height * 0.22;
    const driftA = motionPaused ? 0 : Math.sin(time * 0.00035 + sy * 0.0006) * width * 0.08;
    const driftB = motionPaused ? 0 : Math.cos(time * 0.00028 + sy * 0.0005) * height * 0.07;
    const radA = Math.max(width, height) * 0.5;
    const aurAX = width * 0.22 + driftA;
    const aurAY = height * 0.22 - driftB - scrollAuroraShiftY * 0.5;
    const aurA = ctx.createRadialGradient(aurAX, aurAY, 0, aurAX, aurAY, radA);
    aurA.addColorStop(0, `rgba(${rib1[0] | 0}, ${rib1[1] | 0}, ${rib1[2] | 0}, ${rib1[3].toFixed(2)})`);
    aurA.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aurA;
    ctx.fillRect(0, 0, width, height);

    const aurBX = width * 0.8 - driftA;
    const aurBY = height * 0.78 + driftB + scrollAuroraShiftY * 0.5;
    const aurB = ctx.createRadialGradient(aurBX, aurBY, 0, aurBX, aurBY, radA);
    aurB.addColorStop(0, `rgba(${rib2[0] | 0}, ${rib2[1] | 0}, ${rib2[2] | 0}, ${rib2[3].toFixed(2)})`);
    aurB.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = aurB;
    ctx.fillRect(0, 0, width, height);

    // 3. Multi-Plane Section-to-Section Parallax Transition Worlds!
    // Outgoing section recedes upward (-smoothT) while incoming section rises from below (1 - smoothT)
    if (idx === nextIdx || smoothT < 0.01) {
      drawSectionParallaxWorld(chA, palA, 1, 0, sy, vel, time, isDark, motionPaused);
    } else if (smoothT > 0.99) {
      drawSectionParallaxWorld(chB, palB, 1, 0, sy, vel, time, isDark, motionPaused);
    } else {
      drawSectionParallaxWorld(chA, palA, 1 - smoothT, -smoothT, sy, vel, time, isDark, motionPaused);
      drawSectionParallaxWorld(chB, palB, smoothT, 1 - smoothT, sy, vel, time, isDark, motionPaused);
    }

    // 4. Update 5-Plane Aerial-Perspective SVG Diorama, Campus Lights, Sea Shimmer & 8-Chapter HUD
    if (forceHorizonSync || Math.abs(sy - lastHorizonScroll) > 0.18) {
      forceHorizonSync = false;
      lastHorizonScroll = sy;

      const rgbaStr = (c) => `rgba(${c[0] | 0}, ${c[1] | 0}, ${c[2] | 0}, ${c[3].toFixed(2)})`;
      const farCol = lerpArr(palA.farCol, palB.farCol, smoothT);
      const midCol = lerpArr(palA.midCol, palB.midCol, smoothT);
      const canopyCol = lerpArr(palA.canopyCol, palB.canopyCol, smoothT);
      const seaCol = lerpArr(palA.seaCol, palB.seaCol, smoothT);
      const foreCol = lerpArr(palA.foreCol, palB.foreCol, smoothT);

      if (gridEl) {
        gridEl.style.opacity = lerp(chA.gridAlpha, chB.gridAlpha, smoothT).toFixed(2);
      }

      const globalProgress = Math.min(1, Math.max(0, sy / Math.max(1, sharedScrollState.maxScroll)));
      const orbX = lerp(width * 0.15, width * 0.85, globalProgress);
      if (orbEl) {
        const arcHeight = Math.sin(globalProgress * Math.PI);
        const orbY = height * 0.54 - arcHeight * (height * 0.36);
        orbEl.style.transform = `translate3d(${orbX.toFixed(1)}px, ${orbY.toFixed(1)}px, 0)`;
      }

      // [islands, campus, canopy, waves, fore, campusLights, seaShimmer]
      const hWeights = lerpArr(chA.horizons, chB.horizons, smoothT);
      const mxShift = motionPaused ? 0 : sharedScrollState.smoothMouseX;
      const panShift = (globalProgress - 0.5) * 195 + mxShift * 26;

      // Continuous per-pixel scroll depth waves so EVERY scroll movement shifts the 5 planes differentially
      const scrollDriftFar = Math.sin(sy * 0.0014) * 12;
      const scrollDriftMid = Math.cos(sy * 0.002) * 18;
      const scrollDriftCanopy = Math.sin(sy * 0.0026 + 1.1) * 24;
      const scrollDriftSea = Math.cos(sy * 0.0032) * 15;
      const scrollDriftFore = -((sy * 0.18) % 36);

      if (islandsEl) {
        islandsEl.style.color = rgbaStr(farCol);
        islandsEl.style.opacity = hWeights[0].toFixed(2);
        const iy = (1 - hWeights[0]) * 64 + scrollDriftFar;
        islandsEl.style.transform = `translate3d(${(-panShift * 0.48).toFixed(1)}px, ${iy.toFixed(1)}px, 0)`;
      }
      if (mountainsEl) {
        mountainsEl.style.color = rgbaStr(midCol);
        mountainsEl.style.opacity = hWeights[1].toFixed(2);
        const myOff = (1 - hWeights[1]) * 82 + scrollDriftMid;
        mountainsEl.style.transform = `translate3d(${(-panShift * 0.88).toFixed(1)}px, ${myOff.toFixed(1)}px, 0)`;
      }
      if (campusLightsEl) {
        const lightStrength = hWeights[5] * (isDark ? 0.95 : 0.65);
        campusLightsEl.setAttribute('opacity', lightStrength.toFixed(2));
      }
      if (canopyEl) {
        canopyEl.style.color = rgbaStr(canopyCol);
        canopyEl.style.opacity = hWeights[2].toFixed(2);
        const cyOff = (1 - hWeights[2]) * 74 + scrollDriftCanopy;
        canopyEl.style.transform = `translate3d(${(panShift * 1.18).toFixed(1)}px, ${cyOff.toFixed(1)}px, 0)`;
      }
      if (wavesEl) {
        wavesEl.style.color = rgbaStr(seaCol);
        wavesEl.style.opacity = hWeights[3].toFixed(2);
        const wyOff = (1 - hWeights[3]) * 66 + scrollDriftSea;
        wavesEl.style.transform = `translate3d(${(-panShift * 1.48).toFixed(1)}px, ${wyOff.toFixed(1)}px, 0)`;
      }
      if (shimmerEl) {
        shimmerEl.style.opacity = (hWeights[6] * (isDark ? 0.78 : 0.58)).toFixed(2);
        const shimScale = (0.85 + Math.sin(sy * 0.008) * 0.15).toFixed(2);
        shimmerEl.style.transform = `translate3d(${orbX.toFixed(1)}px, 0, 0) scaleX(${shimScale})`;
      }
      if (foreEl) {
        foreEl.style.color = rgbaStr(foreCol);
        foreEl.style.opacity = hWeights[4].toFixed(2);
        const fyOff = (1 - hWeights[4]) * 52 + scrollDriftFore;
        foreEl.style.transform = `translate3d(${(panShift * 1.85).toFixed(1)}px, ${fyOff.toFixed(1)}px, 0)`;
      }

      const nearestIdx = smoothT > 0.5 ? nextIdx : idx;
      if (nearestIdx !== activeChapterIdx) {
        activeChapterIdx = nearestIdx;
        const totalStr = String(BIOME_CHAPTERS.length).padStart(2, '0');
        const stepStr = String(nearestIdx + 1).padStart(2, '0');
        if (hudStepEl) hudStepEl.textContent = `${stepStr} / ${totalStr}`;
        if (hudTitleEl) hudTitleEl.textContent = BIOME_CHAPTERS[nearestIdx].title;
        hudDots.forEach((d, di) => d.classList.toggle('active', di === nearestIdx));
      }
    }

    const activeMode = BIOME_CHAPTERS[smoothT > 0.5 ? nextIdx : idx].mode;
    const warpLen = Math.min(24, Math.abs(vel) * 0.72);

    // 5. Render 3D Z-Depth Particles + Scroll-Velocity Light-Warp Streaks
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      if (!motionPaused) {
        const sway = Math.sin(time * 0.0014 + p.phase) * 0.35 * p.z;
        p.x += p.vx + sway - sharedScrollState.smoothMouseX * 0.2 * p.z;
        p.y += p.vy - vel * 0.55 * p.z;

        const cdx = p.x - pointerX;
        const cdy = p.y - pointerY;
        const cDistSq = cdx * cdx + cdy * cdy;
        if (cDistSq > 1 && cDistSq < 16900) {
          const cDist = Math.sqrt(cDistSq);
          const push = ((130 - cDist) / 130) * 1.35 * p.z;
          p.x += (cdx / cDist) * push;
          p.y += (cdy / cDist) * push;
        }

        if (p.y < -20) p.y = height + 20;
        if (p.y > height + 20) p.y = -20;
        if (p.x < -20) p.x = width + 20;
        if (p.x > width + 20) p.x = -20;
      }

      const twinkle =
        activeMode === 'fireflies'
          ? 0.24 + Math.abs(Math.sin(time * 0.003 + p.phase)) * 0.65
          : 0.46;

      if (warpLen > 2.0 && !motionPaused) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x, p.y + (vel > 0 ? warpLen : -warpLen) * p.z);
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${(twinkle * 0.68).toFixed(2)})`;
        ctx.lineWidth = Math.max(1, p.r * 0.9);
        ctx.stroke();
      } else {
        ctx.beginPath();
        if (activeMode === 'bubbles') {
          ctx.arc(p.x, p.y, p.r * 1.4, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.5)`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        } else {
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${twinkle.toFixed(2)})`;
          ctx.fill();
        }
      }

      if (activeMode === 'neural') {
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 12500) {
            const alpha = (1 - distSq / 12500) * 0.22;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    }

    if (!document.hidden) {
      requestAnimationFrame(renderBiomeCanvas);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      forceHorizonSync = true;
      requestAnimationFrame(renderBiomeCanvas);
    }
  });

  requestAnimationFrame(renderBiomeCanvas);
}

/* ============================================================================
   MODULE 12: DRAGGABLE ECOBOT WIDGET
   Drag the "Ask UMSKAL AI" button (or the chat window header) anywhere on screen.
   - Pointer Events => one code path for mouse, touch and pen
   - 5px threshold => a normal tap/click still opens/closes the chat
   - Position is clamped to the viewport and saved in localStorage
   - Chat window auto-flips above/below and left/right so it never leaves the screen
   - Keyboard: focus the button, then Shift + Arrow keys to nudge it
   - Double-click the chat header to snap back to the default corner
   ============================================================================ */
function initDraggableChatbot() {
  const widget = document.getElementById('chatbot-widget');
  const launcher = document.getElementById('chatbot-toggle-btn');
  const panel = document.getElementById('chatbot-panel');
  const header = panel ? panel.querySelector('.chatbot-header') : null;
  if (!widget || !launcher || !panel) return;

  const POS_KEY = 'kaloop_umskal_chatbot_pos';
  const MARGIN = 8;          // min gap from viewport edge (px)
  const GAP = 12;            // gap between launcher and chat window (px)
  const THRESHOLD = 5;       // px of movement before a press becomes a drag
  const NUDGE = 20;          // keyboard nudge distance (px)

  let drag = null;
  let suppressClick = false;

  const clamp = (v, min, max) => Math.min(Math.max(v, min), Math.max(min, max));

  const getViewportSize = () => ({
    vw: document.documentElement.clientWidth || window.innerWidth,
    vh: document.documentElement.clientHeight || window.innerHeight
  });

  /* Move the launcher (and the chat window attached to it) to x,y, kept on-screen. */
  function placeWidget(x, y) {
    const { vw, vh } = getViewportSize();
    const nx = clamp(x, MARGIN, vw - widget.offsetWidth - MARGIN);
    const ny = clamp(y, MARGIN, vh - widget.offsetHeight - MARGIN);
    widget.style.left = nx + 'px';
    widget.style.top = ny + 'px';
    widget.style.right = 'auto';
    widget.style.bottom = 'auto';
    return { x: nx, y: ny };
  }

  /* Put the chat window above/below and left/right of the launcher, whichever fits. */
  function positionPanel() {
    if (panel.classList.contains('hidden')) return;
    const { vw, vh } = getViewportSize();
    // On mobile screens (<= 640px), CSS docks the panel as a responsive bottom sheet
    if (vw <= 640) {
      panel.style.left = '';
      panel.style.top = '';
      panel.style.right = '';
      panel.style.bottom = '';
      return;
    }
    const r = widget.getBoundingClientRect();
    const pw = panel.offsetWidth;
    const ph = panel.offsetHeight;
    const spaceAbove = r.top;
    const spaceBelow = vh - r.bottom;
    const openAbove = spaceAbove >= ph + GAP + MARGIN || spaceAbove >= spaceBelow;

    let top = openAbove ? r.top - GAP - ph : r.bottom + GAP;
    let left = r.right - pw; // right edges aligned by default
    left = clamp(left, MARGIN, vw - pw - MARGIN);
    top = clamp(top, MARGIN, vh - ph - MARGIN);

    panel.style.left = left - r.left + 'px';
    panel.style.top = top - r.top + 'px';
    panel.style.right = 'auto';
    panel.style.bottom = 'auto';
  }

  function savePosition() {
    const r = widget.getBoundingClientRect();
    try {
      localStorage.setItem(POS_KEY, JSON.stringify({ x: r.left, y: r.top }));
    } catch (err) { /* private mode / storage full: ignore */ }
  }

  function resetPosition() {
    ['left', 'top', 'right', 'bottom'].forEach((p) => { widget.style[p] = ''; });
    try { localStorage.removeItem(POS_KEY); } catch (err) { /* ignore */ }
    positionPanel();
  }

  /* ---- Pointer handlers (shared by launcher + chat header) ---- */
  function onPointerDown(e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    // On mobile screens (<= 640px) the chat panel is docked, so only drag the floating launcher
    if (e.currentTarget === header && window.innerWidth <= 640) return;
    // Don't start a drag from the small header buttons (settings / reset / close)
    if (e.currentTarget === header && e.target.closest('button')) return;
    suppressClick = false;
    const r = widget.getBoundingClientRect();
    drag = {
      id: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: r.left,
      originY: r.top,
      active: false,
      el: e.currentTarget
    };
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  }

  function onPointerMove(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.active) {
      if (Math.hypot(dx, dy) < THRESHOLD) return;
      drag.active = true;
      widget.classList.add('dragging');
      document.body.classList.add('chatbot-dragging');
    }
    placeWidget(drag.originX + dx, drag.originY + dy);
    positionPanel();
    e.preventDefault();
  }

  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const wasDragging = drag.active;
    try { drag.el.releasePointerCapture(drag.id); } catch (err) { /* ignore */ }
    drag = null;
    if (wasDragging) {
      suppressClick = true; // swallow the click that follows a drag
      setTimeout(() => { suppressClick = false; }, 300);
      widget.classList.remove('dragging');
      document.body.classList.remove('chatbot-dragging');
      savePosition();
    }
  }

  [launcher, header].forEach((el) => {
    if (!el) return;
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
  });

  // A drag must NOT toggle the chat. This runs before the toggle handler
  // because initDraggableChatbot() is called before bindEventListeners().
  launcher.addEventListener('click', (e) => {
    if (suppressClick) {
      e.stopImmediatePropagation();
      e.preventDefault();
      suppressClick = false;
    }
  }, true);

  /* ---- Keyboard nudge (Shift + Arrow keys on the focused launcher) ---- */
  launcher.addEventListener('keydown', (e) => {
    if (!e.shiftKey) return;
    const moves = { ArrowLeft: [-NUDGE, 0], ArrowRight: [NUDGE, 0], ArrowUp: [0, -NUDGE], ArrowDown: [0, NUDGE] };
    const m = moves[e.key];
    if (!m) return;
    e.preventDefault();
    const r = widget.getBoundingClientRect();
    placeWidget(r.left + m[0], r.top + m[1]);
    positionPanel();
    savePosition();
  });

  if (header) {
    header.addEventListener('dblclick', (e) => {
      if (!e.target.closest('button')) resetPosition();
    });
    header.title = 'Drag to move, double click to reset position';
  }
  launcher.title = 'Drag to move or click to chat';

  /* ---- Keep chat window on-screen whenever it opens, and on resize ---- */
  new MutationObserver(positionPanel).observe(panel, { attributes: true, attributeFilter: ['class'] });

  window.addEventListener('resize', () => {
    const { vw } = getViewportSize();
    if (vw <= 640) {
      // Keep mobile launcher anchored cleanly to bottom-right safe area on resize
      ['left', 'top', 'right', 'bottom'].forEach((p) => { widget.style[p] = ''; });
    } else if (widget.style.left) {
      const r = widget.getBoundingClientRect();
      placeWidget(r.left, r.top);
    }
    positionPanel();
  });

  /* ---- Restore saved position (desktop/tablet only so mobile stays safely anchored) ---- */
  try {
    const { vw } = getViewportSize();
    const saved = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
    if (vw > 640 && saved && Number.isFinite(saved.x) && Number.isFinite(saved.y)) {
      placeWidget(saved.x, saved.y);
    }
  } catch (err) { /* ignore corrupt value */ }
}

/* ============================================================================
   MODULE 13: PAYMENT STEP — DuitNow QR + REAL BUSINESS NOTIFICATION
   Flow: Checkout form -> Payment step (QR + exact amount + order reference)
         -> "I've paid" -> opens WhatsApp to the business with the order details
            (+ optional automatic email via EmailJS) -> order shown as PENDING
            until the seller verifies the payment in their bank/e-wallet app.
   No backend needed. The site cannot verify a payment by itself: the seller
   confirms it manually by matching the amount + order reference.
   ============================================================================ */

/* >>>>>>>>>>>>>>>>>  EDIT THIS BLOCK WITH THE REAL BUSINESS DETAILS  <<<<<<<<<<<<<<<<< */
const PAYMENT_CONFIG = {
  businessName: 'KALoop UMSKAL EcoMart',
  // WhatsApp number in international format, digits only (Malaysia: 60 + number without 0)
  // e.g. 013-882 4910  ->  '60138824910'
  whatsappNumber: '60138146702',
  // QR image shown to the customer. Save your real DuitNow / TNG / MAE QR here.
  qrImage: 'assets/duitnow-qr.png',
  // Other names/extensions tried automatically if qrImage is not found
  qrAlternates: ['assets/duitnow-qr.jpg', 'assets/duitnow-qr.jpeg', 'assets/duitnow-qr.webp', 'duitnow-qr.png', 'duitnow-qr.jpg', 'qr.png', 'qr.jpg'],
  accountName: 'YOUR NAME / BUSINESS NAME',   // name that appears when the customer scans
  // Shown for the "FPX / online banking" option (manual bank transfer for this prototype)
  bank: { name: 'Maybank', accountNo: 'XXXXXXXXXXXX', holder: 'YOUR NAME / BUSINESS NAME' },
  // Optional automatic email to the business inbox (free plan at emailjs.com). Leave '' to disable.
  emailjs: { publicKey: '', serviceId: '', templateId: '' }
};

let pendingOrder = null;

function formatItemsForMessage(items) {
  return items.map((it) => `- ${it.qty}x ${it.title} (RM ${(it.price * it.qty).toFixed(2)})`).join('\n');
}

function buildOrderMessage(order, txnRef) {
  const lines = [
    `*NEW ORDER - ${PAYMENT_CONFIG.businessName}*`,
    `Order ID: ${order.id}`,
    `Name: ${order.buyerName}`,
    `Matric/ID: ${order.buyerMatric}`,
    `Phone: ${order.buyerPhone}`,
    '',
    'Items:',
    formatItemsForMessage(order.items),
    '',
    `Fulfilment: ${order.deliveryMethod === 'evrunner' ? 'Bicycle Runner (hostel drop-off)' : order.hub}`,
    `Payment method: ${order.paymentMethod}`,
    `Amount: RM ${order.amount.toFixed(2)}`
  ];
  if (order.paymentMethod.startsWith('Cash')) {
    lines.push('', 'I will pay CASH at the meetup. Please confirm the time & place.');
  } else {
    if (txnRef) lines.push(`Transaction ref / last 4 digits: ${txnRef}`);
    lines.push('', 'I have PAID. My payment screenshot is attached below.');
  }
  return lines.join('\n');
}

function openWhatsAppToBusiness(message) {
  const num = PAYMENT_CONFIG.whatsappNumber.replace(/\D/g, '');
  window.open(`https://wa.me/${num}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
}

/* Optional: automatic email to the business via EmailJS REST API (no library needed). */
async function sendOrderEmail(order, txnRef) {
  const cfg = PAYMENT_CONFIG.emailjs;
  if (!cfg.publicKey || !cfg.serviceId || !cfg.templateId) return false;
  try {
    const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: cfg.serviceId,
        template_id: cfg.templateId,
        user_id: cfg.publicKey,
        template_params: {
          order_id: order.id,
          buyer_name: order.buyerName,
          buyer_matric: order.buyerMatric,
          buyer_phone: order.buyerPhone,
          items: formatItemsForMessage(order.items),
          amount: `RM ${order.amount.toFixed(2)}`,
          payment_method: order.paymentMethod,
          fulfilment: order.deliveryMethod === 'evrunner' ? 'Bicycle Runner' : order.hub,
          txn_ref: txnRef || '-'
        }
      })
    });
    return res.ok;
  } catch (err) {
    return false;
  }
}

/* Step 1: checkout form submitted -> build the order and show the payment screen. */
function handleCheckoutSubmit(e) {
  e.preventDefault();
  const { detailedItems, grandTotal } = calculateCartTotals();
  if (detailedItems.length === 0) {
    showToast('Your UMSKAL EcoCart is empty!');
    return;
  }
  const deliveryMethod = document.querySelector('input[name="deliveryMethod"]:checked')?.value || 'locker';
  pendingOrder = {
    id: `UMSKAL-${Math.floor(100000 + Math.random() * 900000)}`,
    buyerName: document.getElementById('buyer-name').value.trim(),
    buyerMatric: document.getElementById('buyer-matric').value.trim().toUpperCase(),
    buyerPhone: document.getElementById('buyer-phone').value.trim(),
    paymentMethod: document.querySelector('input[name="paymentMethod"]:checked')?.value || 'DuitNow QR / SiswaPay',
    deliveryMethod,
    hub: state.selectedHub,
    items: detailedItems.map((it) => ({ title: it.title, qty: it.qty, price: it.price })),
    amount: grandTotal + (deliveryMethod === 'evrunner' ? 2.0 : 0)
  };
  renderPaymentStep(pendingOrder);
}

function renderPaymentStep(order) {
  const formView = document.getElementById('checkout-form-view');
  const payView = document.getElementById('payment-step-view');
  const successView = document.getElementById('order-success-view');
  if (!payView) return;

  const isCash = order.paymentMethod.startsWith('Cash');
  const isBank = order.paymentMethod.startsWith('FPX');

  let payBlock;
  if (isCash) {
    payBlock = `
      <div class="pay-box">
        <strong>🤝 Pay cash at the meetup</strong>
        <p>Tap the button below to message the seller on WhatsApp and agree on a time &amp; place
        (Menara UMSKAL, Anjung Siswa or Perpustakaan). Bring exactly <strong>RM ${order.amount.toFixed(2)}</strong>.</p>
      </div>`;
  } else if (isBank) {
    const b = PAYMENT_CONFIG.bank;
    payBlock = `
      <div class="pay-box">
        <strong>🏦 Online banking transfer</strong>
        <dl class="pay-details">
          <dt>Bank</dt><dd>${escapeHTML(b.name)}</dd>
          <dt>Account no.</dt><dd><code>${escapeHTML(b.accountNo)}</code></dd>
          <dt>Account name</dt><dd>${escapeHTML(b.holder)}</dd>
          <dt>Amount</dt><dd><strong>RM ${order.amount.toFixed(2)}</strong></dd>
          <dt>Reference</dt><dd><code>${escapeHTML(order.id)}</code></dd>
        </dl>
      </div>`;
  } else {
    payBlock = `
      <div class="pay-box pay-qr">
        <strong>📱 Scan with any banking / e-wallet app</strong>
        <img id="payment-qr-img" class="pay-qr-img" src="${escapeHTML(PAYMENT_CONFIG.qrImage)}"
             alt="DuitNow payment QR code for ${escapeHTML(PAYMENT_CONFIG.businessName)}" width="240" height="240" />
        <div class="pay-qr-name">${escapeHTML(PAYMENT_CONFIG.accountName)}</div>
        <div class="pay-amount">RM ${order.amount.toFixed(2)}</div>
        <p class="pay-hint">Enter the exact amount and put <code>${escapeHTML(order.id)}</code> as the payment reference / note.</p>
      </div>`;
  }

  payView.innerHTML = `
    <div class="modal-header-block">
      <span class="eyebrow">Step 2 of 2, Order ${escapeHTML(order.id)}</span>
      <h2>${isCash ? 'Reserve Your Order' : 'Complete Your Payment'}</h2>
    </div>
    <div class="pay-grid">
      ${payBlock}
      <div class="pay-box">
        <strong>Your order</strong>
        <ul class="pay-items">
          ${order.items.map((it) => `<li><span>${it.qty}x ${escapeHTML(it.title)}</span><span>RM ${(it.price * it.qty).toFixed(2)}</span></li>`).join('')}
        </ul>
        <div class="pay-total"><span>Total</span><strong>RM ${order.amount.toFixed(2)}</strong></div>
        ${
          isCash
            ? ''
            : `<div class="form-group" style="margin-top:12px;">
                 <label for="pay-txn-ref">Transaction ID or last 4 digits (optional)</label>
                 <input type="text" id="pay-txn-ref" class="form-control" maxlength="30" placeholder="e.g., 8842" autocomplete="off" />
               </div>`
        }
        <button type="button" class="btn btn-primary btn-block btn-lg" id="confirm-paid-btn">
          ${isCash ? 'Reserve and Message Seller on WhatsApp' : "I Have Paid, Send Proof via WhatsApp"}
        </button>
        <p class="pay-hint">WhatsApp will open with your order details filled in.
        ${isCash ? '' : '<strong>Attach your payment screenshot</strong> before pressing send. '}
        The seller confirms your order once they see the payment.</p>
        <button type="button" class="btn btn-outline btn-block" id="back-to-checkout-btn">Back to checkout</button>
      </div>
    </div>`;

  // If the real QR is missing, try other names, then show a built-in placeholder (never a broken icon)
  const qr = document.getElementById('payment-qr-img');
  if (qr) {
    const tries = [...PAYMENT_CONFIG.qrAlternates];
    const inlinePlaceholder =
      'data:image/svg+xml;utf8,' +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300"><rect width="300" height="300" fill="#fff"/>' +
        '<rect x="10" y="10" width="280" height="280" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="10 8"/>' +
        '<text x="150" y="120" text-anchor="middle" font-family="Arial" font-size="18" font-weight="700" fill="#0f294a">QR IMAGE NOT FOUND</text>' +
        '<text x="150" y="150" text-anchor="middle" font-family="Arial" font-size="13" fill="#475569">Put your QR at</text>' +
        '<text x="150" y="172" text-anchor="middle" font-family="Arial" font-size="13" font-weight="700" fill="#475569">assets/duitnow-qr.png</text>' +
        '<text x="150" y="200" text-anchor="middle" font-family="Arial" font-size="12" fill="#64748b">(next to index.html)</text></svg>'
      );
    qr.addEventListener('error', () => {
      const next = tries.shift();
      if (next) {
        qr.src = next;
      } else if (qr.dataset.done !== '1') {
        qr.dataset.done = '1';
        qr.src = inlinePlaceholder;
        console.warn('[KALoop] QR image not found. Save it as assets/duitnow-qr.png next to index.html');
      }
    });
  }

  document.getElementById('back-to-checkout-btn')?.addEventListener('click', () => {
    payView.classList.add('hidden');
    formView?.classList.remove('hidden');
  });
  document.getElementById('confirm-paid-btn')?.addEventListener('click', () => {
    const txnRef = (document.getElementById('pay-txn-ref')?.value || '').trim();
    // Open WhatsApp FIRST and synchronously, otherwise mobile browsers block the pop-up
    openWhatsAppToBusiness(buildOrderMessage(order, txnRef));
    sendOrderEmail(order, txnRef).then((ok) => {
      if (ok) showToast('Order email sent to the seller ✉️');
    });
    finalizeOrder(order, txnRef);
  });

  formView?.classList.add('hidden');
  successView?.classList.add('hidden');
  payView.classList.remove('hidden');
}

/* Step 2: customer says they paid -> clear cart, update ledger, show PENDING receipt. */
function finalizeOrder(order, txnRef) {
  const { itemCount, retailSavings, totalCo2 } = calculateCartTotals();
  const isCash = order.paymentMethod.startsWith('Cash');
  const lockerPin = String(Math.floor(100000 + Math.random() * 900000));

  state.campusStats.co2 = Number((state.campusStats.co2 + totalCo2).toFixed(1));
  state.campusStats.items += itemCount;
  state.campusStats.savings += retailSavings;
  localStorage.setItem(STORAGE_KEYS.CAMPUS_STATS, JSON.stringify(state.campusStats));
  updateCampusStatsUI();

  state.cart = [];
  state.appliedPromo = null;
  saveCartState();
  updateCartUI();
  runSmartAIRecommender();
  pendingOrder = null;

  document.getElementById('payment-step-view')?.classList.add('hidden');
  const successView = document.getElementById('order-success-view');
  if (!successView) return;
  successView.classList.remove('hidden');
  successView.innerHTML = `
    <div class="receipt-wrap">
      <div class="receipt-check">✓</div>
      <span class="eyebrow">Order ${escapeHTML(order.id)}, ${isCash ? 'Reserved' : 'Awaiting Payment Verification'}</span>
      <h2>Thank You, ${escapeHTML(order.buyerName)}!</h2>
      <p style="color: var(--text-secondary); font-size: 0.9rem; margin-top: 4px;">
        ID: <code>${escapeHTML(order.buyerMatric)}</code>, RM ${order.amount.toFixed(2)} via ${escapeHTML(order.paymentMethod)}
        ${txnRef ? `, Ref: <code>${escapeHTML(txnRef)}</code>` : ''}
      </p>

      <div class="pay-status-box">
        <strong>What happens next</strong>
        <ol>
          <li>Send the WhatsApp message that just opened${isCash ? '' : ' (with your payment screenshot)'}.</li>
          <li>The seller checks the payment${isCash ? ' at the meetup' : ' in their bank / e-wallet app'} and replies to confirm.</li>
          <li>After confirmation, your ${order.deliveryMethod === 'evrunner' ? 'Bicycle Runner drop-off' : 'EcoLocker pickup'} is released.</li>
        </ol>
        <button type="button" class="btn btn-outline btn-sm" id="resend-wa-btn">Open WhatsApp again</button>
      </div>

      <div class="locker-pin-box">
        <div style="font-size: 0.78rem; color: #94a3b8; text-transform: uppercase; letter-spacing: 0.08em;">
          ${order.deliveryMethod === 'evrunner' ? 'Bicycle Runner PIN' : escapeHTML(order.hub) + ' Access PIN'} (reserved)
        </div>
        <div class="pin-digits">${lockerPin}</div>
        <div style="font-size: 0.8rem; color: #cbd5e1;">Activates once the seller confirms your payment</div>
      </div>

      <div class="impact-cert-card">
        <strong>🌿 UMSKAL EcoCampus Green Impact Certificate</strong>
        <p style="font-size: 0.84rem; margin-top: 6px; color: var(--text-secondary);">
          Your circular purchase rehomed <strong>${itemCount} item(s)</strong>,
          saved <strong>RM ${retailSavings.toFixed(2)}</strong> vs island retail, and avoided
          <strong>${totalCo2.toFixed(1)} kg CO₂e</strong> under SDG 11, 12 &amp; 13.
        </p>
      </div>

      <button type="button" class="btn btn-primary btn-lg" id="finish-order-btn">Done &amp; Return to KALoop</button>
    </div>`;
  document.getElementById('finish-order-btn')?.addEventListener('click', () => {
    document.getElementById('checkout-modal-overlay')?.classList.add('hidden');
  });
  document.getElementById('resend-wa-btn')?.addEventListener('click', () => {
    openWhatsAppToBusiness(buildOrderMessage(order, txnRef));
  });
}

/* ============================================================================
   MODULE 14: CONTACT US FORM -> direct WhatsApp chat with any of the 4 team members
   A single click can only open ONE chat (browsers block several pop-ups), so after the
   form is validated we show one button per member; each opens that member's chat with
   the message already typed.
   ============================================================================ */
const TEAM_CONTACTS = [
  { name: 'Roddick', full: 'Roddick Balai anak Kasi', wa: '60138146702' },
  { name: 'Freadenly', full: 'Freadenly Zulkifli', wa: '601125301097' },
  { name: 'Marconi', full: 'Marconi Peres anak Labang', wa: '60123050749' },
  { name: 'Akeef', full: 'Akeef Nuqman bin Shamsul Khamar', wa: '60146204299' }
];

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const sendBtn = document.getElementById('contact-send-btn');
  const hint = document.getElementById('contact-send-hint');
  const picker = document.getElementById('contact-chat-picker');
  const list = document.getElementById('contact-picker-list');
  const error = document.getElementById('contact-error');
  let currentMessage = '';

  function showForm() {
    picker?.classList.add('hidden');
    sendBtn?.classList.remove('hidden');
    hint?.classList.remove('hidden');
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const topic = document.getElementById('contact-topic').value;
    const message = document.getElementById('contact-message').value.trim();
    if (!name || !message) {
      error?.classList.remove('hidden');
      return;
    }
    error?.classList.add('hidden');
    currentMessage = `*${PAYMENT_CONFIG.businessName} - Contact*\nName: ${name}\nTopic: ${topic}\n\n${message}`;

    list.innerHTML = TEAM_CONTACTS.map(
      (m, i) => `<button type="button" class="btn btn-primary contact-chat-btn" data-idx="${i}">💬 Chat with ${escapeHTML(m.name)}</button>`
    ).join('');
    sendBtn?.classList.add('hidden');
    hint?.classList.add('hidden');
    picker?.classList.remove('hidden');
  });

  list?.addEventListener('click', (e) => {
    const btn = e.target.closest('.contact-chat-btn');
    if (!btn) return;
    const m = TEAM_CONTACTS[Number(btn.dataset.idx)];
    if (!m) return;
    window.open(`https://wa.me/${m.wa}?text=${encodeURIComponent(currentMessage)}`, '_blank', 'noopener');
    btn.textContent = `✅ Opened chat with ${m.name}`;
  });

  document.getElementById('contact-edit-btn')?.addEventListener('click', showForm);
}

/* ============================================================================
   MODULE 15: MOBILE / TOUCH SUPPORT
   - 3-way Pickup Hub sync (header, mobile menu, and checkout modal)
   - "List an Item" link in the mobile menu
   - Closes the mobile menu on outside tap / Escape
   - VisualViewport keyboard tracking so EcoBot & modals stay above mobile keyboards
   - Body scroll lock while drawers, modals, or docked mobile chat are open
   - Flags touch devices so CSS drops hover-only effects
   ============================================================================ */
function initMobileSupport() {
  const root = document.documentElement;
  const syncTouchFlag = () => {
    const coarse = window.matchMedia?.('(hover: none), (pointer: coarse)')?.matches;
    root.classList.toggle('is-touch', Boolean(coarse));
  };
  syncTouchFlag();

  const nav = document.getElementById('primary-nav');
  const menuBtn = document.getElementById('mobile-menu-btn');
  const closeMenu = () => {
    nav?.classList.remove('mobile-open');
    menuBtn?.setAttribute('aria-expanded', 'false');
  };

  // Keep Header, Mobile Menu, and Checkout pickup hub selects synchronized
  const headerSelect = document.getElementById('pickup-hub-select');
  const mobileSelect = document.getElementById('mobile-hub-select');
  const checkoutSelect = document.getElementById('checkout-hub-select');
  if (headerSelect) {
    if (mobileSelect) mobileSelect.innerHTML = headerSelect.innerHTML;
    if (checkoutSelect) checkoutSelect.innerHTML = headerSelect.innerHTML;

    const syncAllHubSelects = () => {
      if (mobileSelect) mobileSelect.value = state.selectedHub;
      if (checkoutSelect) checkoutSelect.value = state.selectedHub;
      const hubPreview = document.getElementById('checkout-hub-preview');
      if (hubPreview) hubPreview.textContent = `${state.selectedHub}, Zero Emission Pickup`;
    };

    headerSelect.addEventListener('change', syncAllHubSelects);

    mobileSelect?.addEventListener('change', () => {
      headerSelect.value = mobileSelect.value;
      headerSelect.dispatchEvent(new Event('change', { bubbles: true }));
      closeMenu();
    });

    checkoutSelect?.addEventListener('change', () => {
      headerSelect.value = checkoutSelect.value;
      headerSelect.dispatchEvent(new Event('change', { bubbles: true }));
    });

    const overlay = document.getElementById('checkout-modal-overlay');
    if (overlay) {
      new MutationObserver(syncAllHubSelects).observe(overlay, { attributes: true, attributeFilter: ['class'] });
    }
    syncAllHubSelects();
  }

  // Sell link in the mobile menu -> same action as the footer sell button
  document.getElementById('nav-sell-mobile')?.addEventListener('click', (e) => {
    e.preventDefault();
    closeMenu();
    document.getElementById('footer-sell-btn')?.click();
  });

  // Close the mobile menu when tapping elsewhere or pressing Escape
  document.addEventListener('click', (e) => {
    if (nav?.classList.contains('mobile-open') && !nav.contains(e.target) && !menuBtn?.contains(e.target)) {
      closeMenu();
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  // Track mobile VisualViewport (on-screen keyboard height & dynamic address bar)
  const syncVisualViewport = () => {
    const vv = window.visualViewport;
    if (!vv) return;
    root.style.setProperty('--vvh', `${Math.round(vv.height)}px`);
    const kbOffset = Math.max(0, Math.round(window.innerHeight - vv.height - vv.offsetTop));
    root.style.setProperty('--kb-offset', `${kbOffset}px`);
    if (kbOffset > 80) {
      const log = document.getElementById('chatbot-messages');
      if (log && !document.getElementById('chatbot-panel')?.classList.contains('hidden')) {
        log.scrollTop = log.scrollHeight;
      }
    }
  };
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', syncVisualViewport, { passive: true });
    window.visualViewport.addEventListener('scroll', syncVisualViewport, { passive: true });
    syncVisualViewport();
  }

  // Lock background page scroll while any modal, cart drawer, or docked mobile chat is open
  const cartDrawer = document.getElementById('cart-drawer');
  const chatPanel = document.getElementById('chatbot-panel');
  const modalOverlays = Array.from(document.querySelectorAll('.modal-overlay'));
  const syncBodyScrollLock = () => {
    const drawerOpen = Boolean(cartDrawer?.classList.contains('open'));
    const modalOpen = modalOverlays.some((el) => !el.classList.contains('hidden'));
    const mobileChatOpen = window.innerWidth <= 640 && Boolean(chatPanel && !chatPanel.classList.contains('hidden'));
    document.body.classList.toggle('modal-open', drawerOpen || modalOpen || mobileChatOpen);
  };
  [cartDrawer, chatPanel, ...modalOverlays].forEach((el) => {
    if (el) {
      new MutationObserver(syncBodyScrollLock).observe(el, { attributes: true, attributeFilter: ['class'] });
    }
  });
  window.addEventListener('resize', syncBodyScrollLock, { passive: true });
}

/* Bootstrap on DOMContentLoaded */
document.addEventListener('DOMContentLoaded', () => {
  loadPersistedState();
  updateCampusStatsUI();
  renderCatalog();
  runSmartAIRecommender();
  updateCartUI();
  initChatbotGreeting();
  initDraggableChatbot(); // must run BEFORE bindEventListeners (click suppression)
  initContactForm();
  initMobileSupport();
  bindEventListeners();
  initParallaxAndRevealEngine();
  initLiveStorefrontDynamics();
  initScrollMorphingBackground();
});
