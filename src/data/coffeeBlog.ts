export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface CoffeeBlogArticle {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  readTimeMinutes: number;
  publishedDate: string;
  authorName: string;
  authorRole: string;
  imageUrl: string;
  relatedCatalogCategory: string;
  keyTakeaways: string[];
  sections: BlogArticleSection[];
}

export const COFFEE_BLOG_ARTICLES: CoffeeBlogArticle[] = [
  {
    slug: 'commercial-espresso-machine-buying-guide',
    category: 'Equipment Guide',
    title: 'Commercial Espresso Machine Buying Guide: Boilers, Groups & Café Sizing',
    excerpt:
      'Match boiler architecture, group head count, electrical load, and water filtration to daily drink volume so your café bar holds rock-solid thermal stability during peak rush.',
    readTimeMinutes: 7,
    publishedDate: 'December 18, 2026',
    authorName: 'CENTER CAFFE Technical Desk',
    authorRole: 'Commercial Equipment Advisory',
    imageUrl: '/assets/images/product_prosumer_espresso_shot_1797521746855.jpg',
    relatedCatalogCategory: 'Coffee Machines',
    keyTakeaways: [
      'Match group heads to peak-hour beverage throughput: 1 group for up to 120 drinks/day, 2 groups for 150–400/day, and 3 groups for 450+ drinks/day.',
      'Independent multi-boiler PID architectures eliminate temperature drop when two baristas pull shots while simultaneously steaming pitcher milk.',
      'Budget for a reverse-osmosis remineralizing water cartridge before installation; scale causes over 70% of commercial boiler service calls.',
    ],
    sections: [
      {
        heading: '1. Sizing Group Heads to Real Peak Throughput',
        paragraphs: [
          'Over-buying a three-group chassis for a boutique pastry bar wastes electrical draw and counter space, while under-sizing a busy corner café creates bottlenecks after five consecutive flat whites. Start from your busiest 60-minute window rather than total daily cups.',
          'For mobile coffee carts, tasting rooms, or dessert bars serving under 120 espresso-based beverages daily, a heavy-duty commercial 1-group rotary machine provides commercial steam recovery inside a compact footprint. Neighborhood specialty cafés typically thrive on a high-clearance 2-group tall-cup chassis, reserving 3-group frames for high-footfall transit hubs and multi-barista stations.',
        ],
        bullets: [
          '1-Group Commercial: 45–60 cm width · 2.2–2.8 kW · Best for micro-bars & catering (<120 drinks/day).',
          '2-Group Tall-Cup: 70–78 cm width · 3.5–4.8 kW · Industry benchmark for specialty coffee shops.',
          '3-Group High-Volume: 95–105 cm width · 5.5–7.5 kW (3-phase) · Dual-barista hospitality counters.',
        ],
      },
      {
        heading: '2. Heat-Exchanger vs. Dual-Boiler vs. Multi-Boiler PID',
        paragraphs: [
          'Heat-exchanger (HX) machines circulate fresh brew water inside a copper or stainless tube running through a single large steam boiler. They excel with traditional Italian espresso blends and require reliable cooling flushes between idle periods.',
          'Multi-boiler PID systems dedicate a separate saturated micro-boiler to each group head alongside an oversized insulated service boiler for dry steam and hot water. This lets a café run light-roasted Ethiopian washed lots at 93.5°C on Group 1 and chocolate-heavy Brazilian espresso blends at 91.5°C on Group 2 without thermal drift.',
        ],
      },
      {
        heading: '3. Plumbing, Electrical & Water Chemistry Checklist',
        paragraphs: [
          'Always verify local three-phase vs. single-phase breaker amperage, a 3/8-inch braided water supply shutoff, and an open floor drain with smooth fall beneath the espresso counter. Proper water hardness (50–75 ppm TDS with balanced alkalinity) protects solenoid valves, flowmeters, and brass boilers while unlocking natural sweetness in the cup.',
        ],
      },
    ],
  },
  {
    slug: 'grinder-dial-in-tips',
    category: 'Barista Calibration',
    title: 'Precision Espresso Grinder Dial-In Tips: Burrs, Dose Ratios & Extraction Yield',
    excerpt:
      'Step-by-step morning calibration routine covering burr geometry, repeatable 1:2 brew ratios, channeling diagnosis, and zero-retention single-dosing workflows.',
    readTimeMinutes: 6,
    publishedDate: 'December 15, 2026',
    authorName: 'Karim Benali',
    authorRole: 'Lead Roaster & Q-Trainer',
    imageUrl: '/assets/images/product_commercial_burr_grinder_1797521748725.jpg',
    relatedCatalogCategory: 'Coffee Grinders',
    keyTakeaways: [
      'Change only one variable per test shot: freeze dose weight first, then adjust grind fineness to land your 1:2 yield in 26–31 seconds.',
      'Purge 3–5 grams of stale grounds after every collar adjustment on classic hopper grinders so the test shot reflects the new burr gap.',
      'Clean flat burrs weekly with brush and food-safe burr tablets to prevent hardened coffee oils from causing sour-bitter astringency.',
    ],
    sections: [
      {
        heading: '1. Lock Your Recipe Ratio Before Touching the Collar',
        paragraphs: [
          'Consistent dial-in begins with a 0.1g digital barista scale under both the portafilter and the shot glass. Pick a fixed dry dose matching your basket size (typically 18.0g to 20.0g) and target a 1:2 liquid beverage weight (36g to 40g out) before evaluating flavor.',
          'When shots run faster than 22 seconds and taste sharp, salty, or hollow, tighten the grind finer in small micro-steps. When flow drips slowly beyond 35 seconds with flat, smoky bitterness, open the burrs coarser and note whether ambient humidity climbed after rain or morning steaming.',
        ],
      },
      {
        heading: '2. Flat Burrs vs. Conical Burrs on the Café Bar',
        paragraphs: [
          'Modern 64mm, 75mm, and 83mm flat steel burrs produce a tight particle distribution that highlights high-clarity floral aromatics and clean acidity in single-origin espressos. Large conical burrs create a slightly bimodal grind profile prized by milk-drink cafés seeking viscous syrupy body and chocolate creaminess through textured milk.',
        ],
        bullets: [
          'Target grind temperature below 45°C during consecutive rush grinding to preserve aromatics.',
          'Use a fine needle WDT tool before calibrated tamping so espresso flow coalesces evenly in bottomless portafilter tests.',
          'Keep hopper beans topped above 40% capacity on gravity grinders for steady feed pressure.',
        ],
      },
    ],
  },
  {
    slug: 'cafe-startup-checklist',
    category: 'Café Operations',
    title: 'Complete Specialty Café Startup Checklist: Equipment, Workflow & Beverage Bar',
    excerpt:
      'From counter ergonomics and grease traps to cold brew prep, barista training kits, and high-margin non-alcoholic beverage pairings—plan your café launch cleanly.',
    readTimeMinutes: 8,
    publishedDate: 'December 11, 2026',
    authorName: 'CENTER CAFFE Hospitality Desk',
    authorRole: 'HoReCa Project Advisory',
    imageUrl: '/assets/images/hero_center_caffe_clean.jpg',
    relatedCatalogCategory: 'Furniture & Café Supplies',
    keyTakeaways: [
      'Design an uninterrupted step-free barista triangle linking grinder, knock-box, espresso group heads, milk fridge, and pitch-rinser.',
      'Pair classic espresso service with high-margin ceremonial matcha, slow-steeped cold brew, and zero-proof botanical coffee mocktails.',
      'Standardize takeaway cup lids across two cup sizes (8oz and 12oz) to reduce storage volume and speed rush handoffs.',
    ],
    sections: [
      {
        heading: '1. Essential Back-of-Bar Hardware Architecture',
        paragraphs: [
          'Smooth service depends more on counter layout than square footage. Position your espresso grinders immediately beside the portafilter lock-in zone, mount a pressurized pitcher rinser directly beside the steam wands, and locate under-counter commercial refrigeration within one pivot step.',
          'Reserve dedicated counter power circuits for a secondary batch brewer or precision kettle station so pour-over guests never queue behind espresso milk orders.',
        ],
        bullets: [
          'Primary Station: 2-group PID espresso machine, primary espresso grinder, decaf/single-origin secondary grinder, knock drawer, calibrated tampers.',
          'Cold Bar & Tea Station: Commercial ice maker, ceremonial matcha whisk bowls, cold brew dispensers, botanical syrup pump rack.',
          'Maintenance & Hygiene: Descaling logbook, food-safe group head detergent, color-coded microfiber steam wand cloths.',
        ],
      },
      {
        heading: '2. Menu Engineering with Specialty Tea & Non-Alcoholic Signatures',
        paragraphs: [
          'Afternoon revenue surges when cafés expand beyond morning cappuccinos. Ceremonial Uji matcha lattes, cold-steeped Arabic or Ethiopian iced pours, and layered salted-caramel citrus espresso mocktails yield 70%+ gross beverage margins while requiring zero additional kitchen hood ventilation.',
        ],
      },
    ],
  },
  {
    slug: 'specialty-brewing-methods',
    category: 'Brewing Science',
    title: 'Specialty Coffee Brewing Methods Compared: V60 Pour-Over, Immersion, Cold Brew & Ibrik',
    excerpt:
      'Dial temperature, grind coarseness, and water-to-coffee ratios across conical pour-over, full immersion, slow cold extraction, and traditional cardamom-spiced ibrik.',
    readTimeMinutes: 6,
    publishedDate: 'December 06, 2026',
    authorName: 'Nadia El Fassi',
    authorRole: 'Sensory & Extraction Specialist',
    imageUrl: '/assets/images/product_pourover_v60_kettle_1797521749640.jpg',
    relatedCatalogCategory: 'Coffee Beans',
    keyTakeaways: [
      'Filter pour-over shines at 1:16 (15g coffee to 240g water at 93°C) with three gentle concentric pours finishing near 2:45.',
      'Full immersion brewers like French Press forgive uneven hand grinding and deliver rounded velvety mouthfeel.',
      'Cold brew steeped 16–18 hours at room or chilled temperature cuts perceived acidity by over 50% while highlighting cacao sweetness.',
    ],
    sections: [
      {
        heading: '1. Conical Pour-Over (V60 & Origami)',
        paragraphs: [
          'Paper-filtered pour-over produces unmatched aromatic transparency for washed East African, Geisha, and high-elevation Andean micro-lots. Always rinse the bleached or oxygen-cleansed filter paper first with hot water to eliminate papery taste and preheat the glass server.',
          'Start with a 45g bloom for 35 seconds to release trapped carbon dioxide from fresh roasts, then pour slowly from the center outward in two steady pulses without agitating grounds high onto the filter walls.',
        ],
      },
      {
        heading: '2. Slow Cold Extraction vs. Japanese Flash-Chilled Iced Coffee',
        paragraphs: [
          'Traditional 18-hour cold brew concentrate steeped at 1:5 or 1:6 creates silky dark-chocolate concentrates ready for dilution with oat milk, tonic water, or ice. By contrast, Japanese flash brewing drips hot 94°C pour-over coffee directly onto weighed ice cubes (40% ice, 60% hot brew water), locking bright jasmine and peach notes into a refreshing crystal-clear glass.',
        ],
        bullets: [
          'V60 Pour-Over: Medium-fine (sea salt) · 1:16 ratio · 92–95°C · 2:30–3:00 total brew time.',
          'French Press Immersion: Coarse grind · 1:15 ratio · 94°C · 4:00 steep, gentle crust skim.',
          'Turkish / Arabic Ibrik: Powder-fine grind · 1:10 ratio · Cold water start, lift just before first crema crest.',
        ],
      },
    ],
  },
  {
    slug: 'non-alcoholic-signature-drink-recipes',
    category: 'Zero-Proof Mixology',
    title: 'Five 100% Non-Alcoholic Signature Café Drink Recipes: Matcha, Espresso Tonic & Mocktails',
    excerpt:
      'Bar-tested zero-proof barista formulations combining single-origin cold brew, ceremonial Kyoto matcha, botanical citrus reductions, and velvety plant micro-foams.',
    readTimeMinutes: 7,
    publishedDate: 'December 01, 2026',
    authorName: 'CENTER CAFFE Beverage Studio',
    authorRole: 'Zero-Proof R&D Team',
    imageUrl: '/assets/images/cat_syrups_mocktails_bar.jpg',
    relatedCatalogCategory: 'Coffee Ingredients & Derivatives',
    keyTakeaways: [
      'Pull espresso onto an iced tonic glass slowly over a bar spoon to preserve carbonation and create an instant two-tone crema cascade.',
      'Pre-whisk ceremonial matcha at 72°C (never boiling) before pouring over iced oat milk to prevent grassy bitterness.',
      'All five café signatures contain 0.0% alcohol and use natural botanical syrups, fresh citrus zest, and roasted Arabica extracts.',
    ],
    sections: [
      {
        heading: '1. Rosemary Citrus Botanical Espresso Tonic (0.0% ABV)',
        paragraphs: [
          'Fill a chilled 300ml highball glass with clear crystal ice, add 15ml botanical blood-orange citrus syrup and 130ml dry quinine tonic water. Pull 38g of bright washed Ethiopian or Kenyan double espresso, allow 15 seconds to rest, then float gently over a chilled bar spoon.',
          'Express a fresh orange peel oil mist above the rim and garnish with a lightly slapped sprig of fresh garden rosemary for an immediate café best seller.',
        ],
      },
      {
        heading: '2. Kyoto Uji Ceremonial Iced Oat Matcha & Salted Vanilla Cloud',
        paragraphs: [
          'Sift 2.5g first-harvest Kyoto Uji matcha into a ceramic bowl and whisk with 50ml 72°C filtered water using a bamboo chasen until frothy emerald micro-crema forms. Pour 150ml chilled barista oat milk over ice with 10ml Madagascar vanilla syrup, layer the matcha neatly on top, and crown with 25ml lightly salted plant-cream cold foam.',
        ],
        bullets: [
          'Salted Caramel Cascara Fizz: 60ml cold brew concentrate + 15ml salted caramel syrup + 120ml sparkling cascara tea over cubed ice.',
          'Spiced Cardamom Cold Brew Spritz: 90ml Yemen-style cardamom cold brew + 10ml raw honey-ginger reduction + sparkling spring water.',
          'Belgian Cocoa Espresso Mocktail: Shaken double ristretto + 20ml dark mocha ganache syrup + crushed ice + fresh grated nutmeg.',
        ],
      },
    ],
  },
];
