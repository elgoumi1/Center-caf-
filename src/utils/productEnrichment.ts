import { CoreLocale, Locale, Product, ProductFaq, ProductSpec } from '../types/marketplace';
import { translateProduct } from '../i18n';

export interface ProductDetailsEnrichment {
  extendedDescription: string;
  extraSpecs: ProductSpec[];
  usageTips: string[];
  faqs: ProductFaq[];
}

type CategoryKey =
  | 'beans'
  | 'ground'
  | 'capsules'
  | 'instant'
  | 'machines'
  | 'grinders'
  | 'accessories'
  | 'ingredients'
  | 'roasting'
  | 'furniture'
  | 'spares';

function resolveCategoryKey(category: string): CategoryKey {
  const c = category.toLowerCase();
  if (c.includes('machine') || c.includes('professional equipment')) return 'machines';
  if (c.includes('grinder')) return 'grinders';
  if (c.includes('spare')) return 'spares';
  if (c.includes('furniture') || c.includes('supplies')) return 'furniture';
  if (c.includes('roasting') || c.includes('production')) return 'roasting';
  if (c.includes('capsule') || c.includes('pod')) return 'capsules';
  if (c.includes('instant')) return 'instant';
  if (c.includes('ingredient') || c.includes('derivative')) return 'ingredients';
  if (c.includes('accessor')) return 'accessories';
  if (c.includes('ground')) return 'ground';
  return 'beans';
}

interface CategoryKnowledgeTemplate {
  overviewSuffix: string;
  technicalRows: ProductSpec[];
  usageTips: string[];
  faqs: (ctx: {
    name: string;
    brand: string;
    origin: string;
    moqLabel: string;
  }) => ProductFaq[];
}

const KNOWLEDGE_BY_LOCALE: Record<CoreLocale, Record<CategoryKey, CategoryKnowledgeTemplate>> &
  Partial<Record<Locale, Record<CategoryKey, CategoryKnowledgeTemplate>>> = {
  en: {
    beans: {
      overviewSuffix:
        'Packed with food-grade oxygen barrier protection and traceable estate lot control to preserve volatile aromatics for both retail coffee bars and commercial espresso service.',
      technicalRows: [
        { label: 'Water Chemistry Target', value: '50 – 85 ppm TDS · pH 6.8 – 7.2' },
        { label: 'Rest Window Post-Roast', value: '7 – 14 days for optimal CO2 degassing' },
        { label: 'Shelf Life (Unopened)', value: '12 months cool dry dark storage (<22°C)' },
      ],
      usageTips: [
        'Grind immediately before brewing to retain volatile floral and sweet aromatics.',
        'For espresso, start with an 18g dose to 36g–40g liquid yield in 27–31 seconds at 93°C.',
        'For pour-over filter, use a 1:16 brew ratio (15g coffee to 240ml water at 92–94°C).',
        'Reseal the one-way valve pouch firmly and store away from steam wands or direct sunlight.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `What brew methods work best with ${name}?`,
          answer: `This ${brand} release sourced from ${origin} performs reliably across 9-bar commercial espresso machines, V60 pour-over drippers, and precision batch brewers when matched to the right burr grind size.`,
        },
        {
          question: `How should I store these beans to maintain peak crema and sweetness?`,
          answer: `Keep beans inside their opaque one-way degassing valve bag at 18–22°C. Avoid freezing daily-service bags to prevent condensation on the bean surface.`,
        },
        {
          question: `Are wholesale café rates available on ${name}?`,
          answer: `Yes. Commercial trade pricing applies automatically from ${moqLabel}, and multi-pallet HoReCa contracts can be requested via the Request for Quotation button or WhatsApp +212 714 640 107.`,
        },
      ],
    },
    ground: {
      overviewSuffix:
        'Precision-milled for immediate consistency across espresso baskets, traditional stovetop moka pots, cezve vessels, and automated hospitality brewers.',
      technicalRows: [
        { label: 'Particle Distribution', value: 'Uniform calibrated commercial mill cut' },
        { label: 'Brew Water Temperature', value: '91°C – 94°C (20–30 ppm carbonate hardness)' },
        { label: 'Barrier Preservation', value: 'Vacuum / inert gas sealed aroma protection' },
      ],
      usageTips: [
        'Use within 3–4 weeks after opening the seal for maximum sweetness and crema stability.',
        'Match filter basket depth strictly to the indicated grind setting (Moka, Espresso, or Turkish).',
        'Pre-warm cups and portafilter handles to stabilize extraction temperature across the brew cycle.',
        'Store in an airtight opaque canister in a cool cabinet rather than a refrigerator.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `Can ${name} be used in both manual espresso machines and Moka pots?`,
          answer: `Yes. Check the grind specification row in the dossier above: ${brand} mills this ${origin} lot specifically to avoid channeling in pressurized baskets and stovetop brewers.`,
        },
        {
          question: `How long does pre-ground coffee stay fresh once opened?`,
          answer: `Sealed inside a clean airtight canister away from humidity, balanced flavor holds for up to 3–4 weeks without bitter oxidation.`,
        },
        {
          question: `Does CENTER CAFFE supply commercial hospitality cases?`,
          answer: `Yes, wholesale case pricing starts at ${moqLabel} with tracked courier delivery and multi-currency invoicing in USD, EUR, GBP, or MAD.`,
        },
      ],
    },
    capsules: {
      overviewSuffix:
        'Hermetically nitrogen-flushed single-serve capsules engineered to withstand 15–19 bar capsule chamber pressure while delivering uniform crema extraction.',
      technicalRows: [
        { label: 'Extraction Pressure Window', value: '9 – 19 bar compatible brewer chamber' },
        { label: 'Single Serving Output', value: '25ml Ristretto · 40ml Espresso · 110ml Lungo' },
        { label: 'Shell Seal', value: 'Hermetic barrier preserving roasted oils 12–18 months' },
      ],
      usageTips: [
        'Run a 2-second blank water flush before inserting a capsule to pre-heat the brew path.',
        'Descale capsule machines every 200 servings using buffered organic descaling solution.',
        'Serve Espresso shots in pre-warmed 60–90ml thick porcelain cups to retain crema.',
        'Recycle empty aluminum or food-grade pods according to local municipal collection programs.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `Which machines accept ${name}?`,
          answer: `Verify the Pod/Capsule format line in the technical table above—these ${brand} capsules match standard Original-line, Vertuo, or K-Cup commercial brewers as specified.`,
        },
        {
          question: `Do single-serve capsules support B2B office and hotel room replenishment?`,
          answer: `Yes. Master cartons begin at ${moqLabel} with wholesale tier discounts automatically applied in the cart or via direct RFQ.`,
        },
        {
          question: `Are these capsules 100% alcohol-free and additive-safe?`,
          answer: `Yes. Every coffee and specialty beverage item on CENTER CAFFE is 100% non-alcoholic and food-grade sealed.`,
        },
      ],
    },
    instant: {
      overviewSuffix:
        'Manufactured via low-temperature freeze-drying or spray-agglomeration to lock in true roasted coffee aromatics with instant hot or cold solubility.',
      technicalRows: [
        { label: 'Solubility', value: 'Rapid dissolution in 80–90°C water or chilled milk' },
        { label: 'Moisture Specification', value: 'Below 3.5% residual moisture for stability' },
        { label: 'Shelf Stability', value: '24 months factory-sealed ambient storage' },
      ],
      usageTips: [
        'Dissolve 2g coffee in 30ml warm water first before adding cold milk and ice to avoid clumping.',
        'Avoid pouring actively boiling 100°C water directly over freeze-dried granules; 85°C preserves sweetness.',
        'Always use a dry spoon when scooping from glass jars or hotel tins to stop moisture caking.',
        'Ideal for quick whipped coffee bases, office dispensers, and hospitality room trays.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `Can ${name} dissolve smoothly in cold water for iced coffee?`,
          answer: `Yes. ${brand} granules dissolve rapidly in a small splash of cool or tepid water prior to topping with ice and chilled milk.`,
        },
        {
          question: `What is the shelf life for hotel and office stockpiling?`,
          answer: `Unopened jars and commercial canisters stay fresh for 18 to 24 months when stored dry below 25°C.`,
        },
        {
          question: `How can offices or hotels order wholesale cartons?`,
          answer: `Switch to the Wholesale tier above for automatic pricing starting at ${moqLabel}, or request a custom freight quote via WhatsApp.`,
        },
      ],
    },
    machines: {
      overviewSuffix:
        'Commercial-spec thermal engineering built for sustained service recovery, stable extraction temperature across consecutive drinks, and technician-friendly internal service access.',
      technicalRows: [
        { label: 'Feed Water Filtration', value: 'Mandatory 0.5–1 µm carbon + scale-softening cartridge' },
        { label: 'Standard Brew Pressure', value: 'Factory calibrated at 9.0 bar (adjustable rotary bypass)' },
        { label: 'Warranty & Technical Docs', value: '12-month commercial parts checklist & wiring diagram' },
      ],
      usageTips: [
        'Allow 18–25 minutes of full heat-soak at morning startup so brass groupheads and portafilters equalize.',
        'Install an inline commercial water softener (target 50–80 ppm total hardness) before connecting plumbing.',
        'Purge steam wands for 1 second before and after every milk pitcher and wipe immediately with a dedicated cloth.',
        'Perform a daily end-of-shift backflush using a blind basket and commercial espresso detergent.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `What electrical and plumbing hookups are required for ${name}?`,
          answer: `Refer to the Boiler, Power, and Plumbing specs in the table above. Commercial ${brand} units are dispatched with pre-checked 220–240V (or regional selectable) power configurations and standard 3/8" BSP water lines.`,
        },
        {
          question: `How many espressos per hour can this unit sustain during peak café rushes?`,
          answer: `Independent insulated boilers and commercial rotary pumps maintain thermal stability across continuous double-shot and steamed milk service without pressure drop.`,
        },
        {
          question: `How is freight delivery and installation documentation handled?`,
          answer: `Machines ship in reinforced ISPM-15 export crates starting from ${moqLabel} B2B pricing, accompanied by technician checklists and direct WhatsApp (+212 714 640 107) commissioning support.`,
        },
      ],
    },
    grinders: {
      overviewSuffix:
        'Engineered for unimodal particle distribution, minimal dead-space retention, and micrometric collar repeatability across changing ambient humidity and bean densities.',
      technicalRows: [
        { label: 'Calibration Resolution', value: 'Stepless micrometric adjustment for 1-second tweaks' },
        { label: 'Safety Thermal Cutoff', value: 'Integrated motor thermal overload protection' },
        { label: 'Service Interval', value: 'Burr chamber brush & alignment inspect every 25 kg' },
      ],
      usageTips: [
        'Always turn the adjustment collar finer only while the burrs are spinning (or empty) to prevent bean jamming.',
        'Purge 3–5 grams of coffee after every meaningful grind-size change before pulling a test shot.',
        'Empty the hopper nightly or store dark oily beans out of the hopper when closed for long periods.',
        'Use food-safe grinder cleaning tablets monthly to strip oxidized coffee oils from burr teeth.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `How do I dial in ${name} when switching between espresso and filter blends?`,
          answer: `Make small step adjustments, purge 3–4g to clear the chute, and measure shot time to target a 1:2 extraction ratio in 27–30 seconds.`,
        },
        {
          question: `What is the expected burr lifespan before replacement?`,
          answer: `Hardened flat steel burrs typically deliver 400–600 kg of roasted coffee, while TiN titanium-coated burrs extend reliable geometry past 2,000 kg.`,
        },
        {
          question: `Can cafés purchase multi-grinder bundles with wholesale discounts?`,
          answer: `Yes, ${brand} trade tier pricing starts at ${moqLabel} and includes regional EU 230V or US 115V voltage verification prior to dispatch.`,
        },
      ],
    },
    accessories: {
      overviewSuffix:
        'Barista-calibrated workflow instruments crafted from food-grade 304 stainless steel, borosilicate glass, or precision silicone to eliminate extraction variables at the espresso bar or pour-over station.',
      technicalRows: [
        { label: 'Contact Food Safety', value: 'BPA-free, 304 food-grade stainless / borosilicate glass' },
        { label: 'Cleaning Compatibility', value: 'Warm mild detergent rinse; dry immediately after wash' },
        { label: 'Barista Fitment', value: 'Standardized commercial 58.5mm / 0.1g competition sizing' },
      ],
      usageTips: [
        'Distribute grounds evenly before applying firm, level vertical tamping pressure (~15 kg).',
        'Keep digital brew scales dry on a silicone pad and recalibrate monthly with a reference 100g weight.',
        'For gooseneck kettles, pour in concentric slow spirals keeping kettle height within 4–5 cm of the coffee bed.',
        'Descaling gooseneck kettles monthly preserves accurate thermal sensor readings.',
      ],
      faqs: ({ name, moqLabel }) => [
        {
          question: `Are sizes compatible with standard commercial espresso machines?`,
          answer: `Yes. ${name} adheres to commercial 58.5mm portafilter geometry and industry-standard brewer ergonomics.`,
        },
        {
          question: `Does the digital timer scale support both espresso and pour-over ratios?`,
          answer: `Yes, 0.1g load-cell precision combined with integrated auto-tare timers supports fast bar espresso dosing and multi-pour filter recipes alike.`,
        },
        {
          question: `Can coffee academies or chains order starter bundles in bulk?`,
          answer: `Wholesale training-bar sets start at ${moqLabel} and ship worldwide in shock-protected foam packaging.`,
        },
      ],
    },
    ingredients: {
      overviewSuffix:
        '100% alcohol-free barista formulations designed for high miscibility in both hot textured milk and cold sparkling or botanical coffee mocktail service.',
      technicalRows: [
        { label: 'Compliance Status', value: '100% Non-Alcoholic (0.0% ABV) Café Formulation' },
        { label: 'Pump Compatibility', value: 'Fits standard 7.5ml / 10ml commercial dosing pumps' },
        { label: 'Storage Guidance', value: 'Cool dry shelf; refrigerate cold-brew liquids once opened' },
      ],
      usageTips: [
        'Swirl syrup or cold brew concentrate directly into warm espresso first before pouring textured milk or tonic.',
        'Keep signature drink dosing consistent at 15–20ml syrup per 350ml beverage for balanced sweetness.',
        'For ceremonial matcha, sift 2g powder into 60ml water at 78°C and whisk briskly in a W-motion before icing.',
        'Shake plant-based barista milk cartons thoroughly prior to chilling at 4°C for glossy micro-foam.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `Are all syrups, cold-brew concentrates, and mocktail mixers on this page 100% alcohol-free?`,
          answer: `Yes. Every ${brand} culinary formulation and zero-proof beverage kit listed on CENTER CAFFE is 100% non-alcoholic (0.0% ABV).`,
        },
        {
          question: `Will ${name} curdle inside citrus or high-acidity single-origin espresso?`,
          answer: `No. These formulations are pH-buffered specifically for specialty espresso, steamed dairy, and oat/almond plant milks.`,
        },
        {
          question: `What is the minimum order for wholesale café bar packs?`,
          answer: `Wholesale barista case pricing unlocks at ${moqLabel} with global courier delivery and dedicated support via WhatsApp +212 714 640 107.`,
        },
      ],
    },
    roasting: {
      overviewSuffix:
        'Commercial roastery-ready raw green coffee and production infrastructure vetted for moisture balance, water activity (<0.60 aw), and reproducible batch thermal transfer.',
      technicalRows: [
        { label: 'Recommended Water Activity', value: '0.52 – 0.58 aw (GrainPro hermetic protection)' },
        { label: 'Cupping & Defect Standard', value: 'Specialty SCA green grading / zero primary defects' },
        { label: 'Documentation', value: 'Lot harvest trace, moisture log & export packing list' },
      ],
      usageTips: [
        'Keep GrainPro inner liners twisted and sealed tight between sample pulls to protect moisture equilibrium.',
        'Preheat cast-iron drums for 40–45 minutes before charging green lots for even convective heat transfer.',
        'Log turning point, yellowing, first crack, and development time ratio (15–20% DTR) across every roast batch.',
        'Empty and vacuum cooling trays and chaff cyclones daily for airflow safety and clean flavor clarity.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `How is freshness maintained on ${name} during sea or LTL freight?`,
          answer: `All green lots from ${origin} ship inside hermetic multi-layer GrainPro barriers within breathable woven sacks to prevent moisture ingress.`,
        },
        {
          question: `Are sample lots or technician commissioning specs available prior to container orders?`,
          answer: `Yes. Use the Request for Quotation button on this page to coordinate sample roasting or ${brand} facility installation specs.`,
        },
        {
          question: `What is the minimum B2B trade volume?`,
          answer: `Commercial roastery pricing starts at ${moqLabel}, with consolidated pallet and FOB shipping quotes handled directly by our trade desk.`,
        },
      ],
    },
    furniture: {
      overviewSuffix:
        'Built to high-traffic commercial hospitality standards combining solid timber/porcelain durability, thermal beverage retention, and easy wipe-down sanitation.',
      technicalRows: [
        { label: 'Commercial Durability', value: 'Heavy-duty HoReCa seating & vitrified serviceware' },
        { label: 'Maintenance Requirement', value: 'Non-abrasive neutral cleaner; avoid harsh bleach' },
        { label: 'Export Crating', value: 'Corner-guarded commercial pallets & partitioned cartons' },
      ],
      usageTips: [
        'Preheat porcelain cappuccino cups atop the espresso machine warming tray for 10+ minutes before service.',
        'Tighten table base leveling feet after placing on tile or hardwood floors to prevent wobbling.',
        'Condition solid wood surfaces quarterly with food-safe beeswax oil to repel espresso spills.',
        'Nest double-wall kraft cups cleanly in counter dispensers away from humid steam vents.',
      ],
      faqs: ({ name, moqLabel }) => [
        {
          question: `Is ${name} rated for daily high-volume café and hotel traffic?`,
          answer: `Yes. Vitrified porcelain handles 2,000+ commercial dishwasher cycles and hospitality seating meets strict commercial load-bearing requirements.`,
        },
        {
          question: `Can dining packages or cup suites be customized for new café openings?`,
          answer: `Yes. Bulk café launch packages start from ${moqLabel} and can be bundled with espresso machines and grinders in a single quote.`,
        },
        {
          question: `How are ceramic and furniture items protected in transit?`,
          answer: `Ceramics use partitioned corrugated dividers while furniture ships blanket-wrapped on reinforced commercial pallets worldwide.`,
        },
      ],
    },
    spares: {
      overviewSuffix:
        'OEM-tolerance preventive maintenance and overhaul parts engineered to restore factory flow rate, group pressure seals, and burr parallelism across commercial machines.',
      technicalRows: [
        { label: 'Thermal & Food Grade', value: 'NSF / FDA-compliant silicone, lead-free brass & TiN steel' },
        { label: 'Preventive Replacement Cycle', value: 'Replace group gaskets & shower screens every 6–12 months' },
        { label: 'Dispatch Priority', value: 'Technician-ready sealed kits dispatched within 24 hours' },
      ],
      usageTips: [
        'Soak old hardened rubber gaskets before prying them out to avoid scratching chrome-plated group seats.',
        'Apply a microscopic trace of food-safe silicone grease along the outer top edge of new gaskets for smooth locking.',
        'Verify pump pressure at 9.0 bar using a portafilter manometer after swapping a rotary vane pump.',
        'Torque burr mounting screws in an alternating star pattern and clean coffee chaff from threads first.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `How do I confirm ${name} fits my commercial espresso machine or grinder?`,
          answer: `Check the Compatibility specification row above—kits follow standardized ${brand} / E61 8.5mm group and 64mm flat-burr carrier bolt patterns.`,
        },
        {
          question: `How often should cafés replace group gaskets and dispersion screens?`,
          answer: `High-volume bars typically change silicone group gaskets every 6 months and inspect shower screens weekly during preventive maintenance.`,
        },
        {
          question: `Do service technicians receive bulk fleet pricing?`,
          answer: `Yes, technician pack discounts activate from ${moqLabel} and carry priority 24-hour courier handling.`,
        },
      ],
    },
  },
  ar: {
    beans: {
      overviewSuffix:
        'معبأة بتقنية الحاجز الغذائي العازل للأكسجين مع تتبع كامل لدفعات الحصاد للحفاظ على الزيوت العطرية والإيحاءات الزهرية في تحضير التقطير والإسبريسو التجاري.',
      technicalRows: [
        { label: 'معيار المياه الموصى به', value: '50 – 85 ppm TDS · حموضة 6.8 – 7.2' },
        { label: 'فترة الراحة بعد التحميص', value: '7 – 14 يوماً لتفريغ الغازات المثالي' },
        { label: 'مدة الصلاحية (مغلقة)', value: '12 شهراً في مكان جاف ومظلم (<22°م)' },
      ],
      usageTips: [
        'اطحن الحبوب مباشرة قبل الاستخلاص للحفاظ على العطور الزهرية والفاكهية.',
        'لتحضير الإسبريسو: ابدأ بجرعة 18 جم لاستخلاص 36–40 جم خلال 27–31 ثانية عند 93°م.',
        'للتقطير (V60): اعتمد نسبة 1:16 (15 جم بن إلى 240 مل ماء عند 92–94°م).',
        'أحكم إغلاق كيس الصمام أحادي الاتجاه واحفظه بعيداً عن الحرارة وأشعة الشمس.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `ما هي أفضل طرق التحضير التي تناسب ${name}؟`,
          answer: `يقدم هذا الإصدار من ${brand} ذو المنشأ (${origin}) نتائج ممتازة في آلات الإسبريسو بضغط 9 بار وكذلك في أدوات التقطير اليدوي والفلتر التجاري عند ضبط درجة الطحن المناسبة.`,
        },
        {
          question: `كيف أحفظ حبوب القهوة للحفاظ على الكريما والحلاوة؟`,
          answer: `احتفظ بالحبوب داخل العبوة الأصلية ذات صمام تفريغ الهواء في درجة حرارة 18–22°م، وتجنب تجميد العبوات المستخدمة يومياً لمنع تكثف الرطوبة.`,
        },
        {
          question: `هل تتوفر أسعار الجملة للمقاهي على ${name}؟`,
          answer: `نعم، تُطبق أسعار الجملة التجارية تلقائياً ابتداءً من ${moqLabel}، ويمكن طلب عروض أسعار الكميات الكبيرة عبر زر طلب عرض سعر أو واتساب +212 714 640 107.`,
        },
      ],
    },
    ground: {
      overviewSuffix:
        'مطحونة بدقة صناعية لضمان تجانس الجزيئات في سلال الإسبريسو، أباريق الموكا، الركوة التركية، ومحضرات القهوة المفلترة.',
      technicalRows: [
        { label: 'تجانس الطحن', value: 'طحن تجاري معاير لتقليل التكتل' },
        { label: 'حرارة ماء التحضير', value: '91°م – 94°م بماء منخفض الكلس' },
        { label: 'حماية النكهة', value: 'تغليف محكم بالنيتروجين أو تفريغ الهواء' },
      ],
      usageTips: [
        'استخدم القهوة المطحونة خلال 3–4 أسابيع من الفتح للاستمتاع بأعلى ثبات للكريما.',
        'طابق حجم السلة وكمية البن بدقة مع نوع الطحن الموضح (إسبريسو، فلتر، أو تركي).',
        'سخن الفناجين ومقبض البورتافلتر مسبقاً لتثبيت حرارة الاستخلاص.',
        'احفظ العبوة في وعاء محكم معتم بعيداً عن الرطوبة والبخار.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `هل يمكن استخدام ${name} في الموكا وآلات الإسبريسو المنزلية؟`,
          answer: `نعم، تطحن ${brand} محصول ${origin} بدقة متوازنة تمنع الانسداد أو الاستخلاص السريع في سلال الإسبريسو وأباريق الموكا.`,
        },
        {
          question: `كم تبقى القهوة المطحونة طازجة بعد فتح العبوة؟`,
          answer: `عند حفظها في وعاء محكم الإغلاق بعيداً عن الضوء والرطوبة، تحافظ على نكهتها المتوازنة لمدة 3–4 أسابيع.`,
        },
        {
          question: `هل يوفر CENTER CAFFE طلبيات جملة للفنادق والمكاتب؟`,
          answer: `نعم، تبدأ أسعار الجملة من ${moqLabel} مع شحن عالمي متتبع وفواتير بعملات USD و EUR و GBP و MAD.`,
        },
      ],
    },
    capsules: {
      overviewSuffix:
        'كبسولات محكمة الإغلاق ومحقونة بالنيتروجين مصممة لتحمل ضغط 15–19 بار داخل حجرة التحضير وإنتاج كريما كثيفة متجانسة.',
      technicalRows: [
        { label: 'نطاق ضغط الاستخلاص', value: 'متوافقة مع أنظمة 9 – 19 بار' },
        { label: 'حجم الكوب الموصى به', value: '25 مل ريستريتو · 40 مل إسبريسو · 110 مل لونغو' },
        { label: 'غلاف الحماية', value: 'ختم محكم يحفظ الزيوت المحمصة 12–18 شهراً' },
      ],
      usageTips: [
        'شغّل دفعة ماء فارغة لمدة ثانيتين قبل إدخال الكبسولة لتسخين مسار التحضير.',
        'أزل الترسبات الكلسية عن آلة الكبسولات كل 200 كوب باستخدام محلول آمن.',
        'قدّم الإسبريسو في فنجان خزفي دافئ سعة 60–90 مل للحفاظ على قوام الكريما.',
        'أعد تدوير كبسولات الألمنيوم بعد استخدامها وفق برامج الفرز المحلية.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `ما هي الآلات المتوافقة مع ${name}؟`,
          answer: `يرجى مراجعة نوع الكبسولة في جدول المواصفات أعلاه؛ حيث تصنع ${brand} هذه الكبسولات لتطابق أنظمة Original أو Vertuo أو K-Cup المحددة.`,
        },
        {
          question: `هل تتوفر عبوات الكرتون التجاري للفنادق والمكاتب؟`,
          answer: `نعم، تتوفر أسعار الجملة ابتداءً من ${moqLabel} مع خصومات فورية في السلة أو عبر طلب عرض سعر.`,
        },
        {
          question: `هل جميع الكبسولات خالية من الكحول بنسبة 100%؟`,
          answer: `نعم، كافة منتجات القهوة والمشروبات في CENTER CAFFE غير كحولية بنسبة 100% ومختومة وفق المعايير الغذائية.`,
        },
      ],
    },
    instant: {
      overviewSuffix:
        'محضرة بالتجفيف بالتجميد أو الرش المجمع عند درجات منخفضة للاحتفاظ بالنكهة المحمصة الأصلية وسرعة الذوبان في الماء الساخن والبارد.',
      technicalRows: [
        { label: 'سرعة الذوبان', value: 'ذوبان فوري في ماء 80–90°م أو حليب بارد' },
        { label: 'نسبة الرطوبة', value: 'أقل من 3.5% لضمان الثبات ومنع التكتل' },
        { label: 'الصلاحية', value: '24 شهراً في العبوة الأصلية المختومة' },
      ],
      usageTips: [
        'أذب 2 جم من القهوة في 30 مل ماء فاتر قبل إضافة الثلج والحليب البارد.',
        'تجنب صب الماء المغلي 100°م مباشرة؛ درجة 85°م تبرز الحلاوة وتمنع المرارة.',
        'استخدم ملعقة جافة تماماً في كل مرة لتجنب دخول الرطوبة إلى البرطمان.',
        'مثالية لتحضير القهوة المخفوقة السريعة وضيافة المكاتب والغرف الفندقية.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `هل يذوب ${name} بسهولة في المشروبات المثلجة؟`,
          answer: `نعم، تذوب حبيبات ${brand} بسرعة فائقة في كمية قليلة من الماء الفاتر قبل إضافة الثلج والحليب.`,
        },
        {
          question: `ما هي مدة الصلاحية للتخزين الفندقي؟`,
          answer: `تبقى البرطمانات والعبوات المختومة طازجة لمدة 18 إلى 24 شهراً عند حفظها في مكان جاف دون 25°م.`,
        },
        {
          question: `كيف تطلب الشركات والفنادق كميات الجملة؟`,
          answer: `اختر وضع الجملة أعلاه للحصول على السعر المخفض ابتداءً من ${moqLabel} أو راسلنا مباشرة عبر واتساب.`,
        },
      ],
    },
    machines: {
      overviewSuffix:
        'هندسة حرارية بمواصفات تجارية تضمن ثبات درجة حرارة التخمير عبر المشروبات المتتالية واسترداداً سريعاً للضغط مع سهولة الصيانة الدورية.',
      technicalRows: [
        { label: 'فلترة المياه الإلزامية', value: 'فلتر كربون 0.5–1 ميكرون + نظام إزالة الكلس' },
        { label: 'ضغط الاستخلاص القياسي', value: 'معاير مصنعياً عند 9.0 بار (صمام دوار قابل للضبط)' },
        { label: 'الضمان والدليل الفني', value: 'قائمة فحص تجارية لمدة 12 شهراً ومخطط التوصيل' },
      ],
      usageTips: [
        'اترك الآلة تسخن لمدة 18–25 دقيقة عند تشغيل الصباح لتتوازن حرارة مجموعات التحضير.',
        'قم بتركيب منقي مياه تجاري قبل وصل خط المياه المستمر (المستهدف 50–80 ppm).',
        'نفّث عصا التبخير لمدة ثانية قبل وبعد كل استخدام وامسحها فوراً بمنشفة مخصصة.',
        'أجرِ تنظيفاً عكسياً يومياً بنهاية الدوام باستخدام السلة العمياء ومنظف الإسبريسو.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `ما هي متطلبات الكهرباء والسباكة لآلة ${name}؟`,
          answer: `توضح مواصفات الغلايات والطاقة والسباكة أعلاه التوصيلات القياسية؛ وتُشحن آلات ${brand} بتكوين 220–240 فولت مع خط مياه 3/8 بوصة قياسي.`,
        },
        {
          question: `هل تحافظ الآلة على الاستقرار الحراري في أوقات الذروة؟`,
          answer: `نعم، الغلايات المستقلة والمعزولة مع المضخة الدوارة التجارية تحافظ على درجة الحرارة وضغط البخار طوال ساعات العمل المزدحمة.`,
        },
        {
          question: `كيف يتم الشحن والتسليم للمقاهي؟`,
          answer: `تُشحن في صناديق خشبية معززة مع أسعار جملة تبدأ من ${moqLabel} ودعم فني عبر واتساب +212 714 640 107.`,
        },
      ],
    },
    grinders: {
      overviewSuffix:
        'مصممة لتوزيع جزيئات متجانس بأقل نسبة هدر (Retention) ودقة ضبط ميكرومترية تمنح الباريستا استقراراً عالياً مع تغير الرطوبة ونوع التحميص.',
      technicalRows: [
        { label: 'دقة المعايرة', value: 'تدرج ميكرومتري مستمر للتعديل الدقيق بالثانية' },
        { label: 'الحماية الحرارية', value: 'قاطع أمان حراري مدمج لحماية المحرك' },
        { label: 'فحص التروس الدوري', value: 'تنظيف الحجرة ومعايرة التروس كل 25 كجم' },
      ],
      usageTips: [
        'عدّل درجة الطحن نحو الأنعم أثناء دوران التروس أو بعد تفريغها لمنع انحشار الحبوب.',
        'اطحن 3–5 جم بعد كل تغيير كبير في العيار لتفريغ البقايا السابقة قبل التذوق.',
        'أفرغ وعاء الحبوب ليلاً واحفظ الخلطات الداكنة بعيداً عن الرطوبة.',
        'استخدم أقراص تنظيف المطاحن الآمنة غذائياً شهرياً لإزالة تراكم زيوت القهوة.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `كيف أعاير ${name} عند تبديل خلطة الإسبريسو؟`,
          answer: `قم بتعديلات ميكرومترية تدريجية مع تفريغ 3–4 جم ثم قس زمن الاستخلاص للوصول إلى نسبة 1:2 خلال 27–30 ثانية.`,
        },
        {
          question: `ما هو العمر الافتراضي لتروس الطحن؟`,
          answer: `تدوم التروس الفولاذية المقسّاة من 400 إلى 600 كجم، بينما تتجاوز التروس المطلية بالتيتانيوم 2,000 كجم بكفاءة عالية.`,
        },
        {
          question: `هل توجد أسعار خاصة لمشاريع المقاهي المتعددة؟`,
          answer: `نعم، تتوفر تسعيرة ${brand} التجارية ابتداءً من ${moqLabel} مع التأكد من توافق الجهد الكهربائي (230 فولت أو 115 فولت).`,
        },
      ],
    },
    accessories: {
      overviewSuffix:
        'أدوات باريستا معايرة مصنوعة من الفولاذ المقاوم للصدأ 304 أو زجاج البوروسيليكات والسيليكون الغذائي لتثبيت جودة التحضير على بار القهوة.',
      technicalRows: [
        { label: 'معيار السلامة الغذائية', value: 'خالية من BPA · فولاذ 304 وزجاج حراري' },
        { label: 'العناية والتنظيف', value: 'تُشطف بمنظف لطيف دافئ وتُجفف فوراً' },
        { label: 'المقاسات القياسية', value: 'معايرة احترافية بقطر 58.5 مم ودقة 0.1 جم' },
      ],
      usageTips: [
        'وزّع البن المطحون بالتساوي قبل الكبس العمودي المستقيم بقوة ثابتة.',
        'احرص على وضع الميزان الرقمي على قاعدة سيليكون جافة ومعايرته دورياً.',
        'عند التقطير بالإبريق عنق الإوزة، صب بحركة دائرية هادئة من ارتفاع 4–5 سم.',
        'أزل الكلس من الغلايات شهرياً للحفاظ على دقة قراءة حساس الحرارة.',
      ],
      faqs: ({ name, moqLabel }) => [
        {
          question: `هل تتوافق المقاسات مع آلات الإسبريسو التجارية؟`,
          answer: `نعم، صُمم ${name} وفق المقاسات التجارية القياسية 58.5 مم ومواصفات بار القهوة المختصة.`,
        },
        {
          question: `هل يدعم الميزان المرفق مؤقت التحضير للإسبريسو والتقطير؟`,
          answer: `نعم، يوفر دقة 0.1 جم مع مؤقت تلقائي مناسب لوزن الجرعات وتوقيت التقطير اليدوي.`,
        },
        {
          question: `هل تتوفر باقات بالجملة لأكاديميات الباريستا؟`,
          answer: `نعم، تبدأ خصومات التجهيز من ${moqLabel} وتصل مغلفة بإسفنج حماية عالمياً.`,
        },
      ],
    },
    ingredients: {
      overviewSuffix:
        'تركيبات بار القهوة غير الكحولية بنسبة 100% مصممة للذوبان المتجانس في المشروبات الساخنة والمثلجة وموكتيلات القهوة والماتشا.',
      technicalRows: [
        { label: 'الامتثال الغذائي', value: 'خالية من الكحول 100% (0.0% ABV)' },
        { label: 'التوافق مع المضخات', value: 'تناسب مضخات الجرعات القياسية 7.5 / 10 مل' },
        { label: 'الحفظ والتخزين', value: 'تحفظ بمكان بارد جاف وتُبرّد المركزات بعد الفتح' },
      ],
      usageTips: [
        'امزج الشراب أو مركز الكولد برو مع الإسبريسو الدافئ أولاً قبل إضافة الحليب أو التونيك البارد.',
        'حافظ على معايرة ثابتة 15–20 مل من الشراب لكل كوب 350 مل لتوازن الحلاوة.',
        'لتحضير الماتشا: انخل 2 جم في 60 مل ماء بحرارة 78°م واخفق بمضرب الخيزران قبل إضافة الثلج.',
        'رجّ عبوات حليب الشوفان واللوز النباتي جيداً عند 4°م قبل التبخير للحصول على رغوة ناعمة.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `هل كافة المركزات والصلصات ومكونات الموكتيل خالية تماماً من الكحول؟`,
          answer: `نعم، جميع منتجات ${brand} ومستلزمات بار القهوة في CENTER CAFFE غير كحولية بنسبة 100% (0.0% ABV).`,
        },
        {
          question: `هل يتكتل ${name} عند دمجه مع الإسبريسو الحامضي أو الحليب النباتي؟`,
          answer: `لا، التركيبة متوازنة الحموضة ومختبرة للذوبان المثالي مع الإسبريسو المختص والحليب الحيواني والنباتي.`,
        },
        {
          question: `ما هو الحد الأدنى لأسعار توريد المقاهي؟`,
          answer: `تبدأ أسعار الكرتون التجاري من ${moqLabel} مع شحن عالمي متاح ودعم مباشر عبر واتساب +212 714 640 107.`,
        },
      ],
    },
    roasting: {
      overviewSuffix:
        'دفعات بن أخضر ومعدات تحميص صناعية مختبرة لتوازن الرطوبة والنشاط المائي (<0.60 aw) وثبات نقل الحرارة عبر دورات الإنتاج.',
      technicalRows: [
        { label: 'النشاط المائي المستهدف', value: '0.52 – 0.58 aw مع بطانة GrainPro' },
        { label: 'التقييم القياسي', value: 'فرز متخصص دون عيوب أولية' },
        { label: 'الوثائق التجارية', value: 'بيان الحصاد وقياس الرطوبة وقائمة الشحن' },
      ],
      usageTips: [
        'أحكم إغلاق أكياس GrainPro الداخلية بعد أخذ العينات للحفاظ على توازن الرطوبة.',
        'سخّن أسطوانة المحمصة من الحديد الزهر لمدة 40–45 دقيقة قبل شحن أول دفعة.',
        'سجل نقطة التحول وبداية التكسير الأول ونسبة التطوير (15–20% DTR) لكل دفعة.',
        'نظف صينية التبريد ومجمع القشور يومياً لضمان تدفق الهواء ونقاء الطعم.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `كيف تُحفظ جودة ${name} أثناء الشحن البحري أو الجوي؟`,
          answer: `تصل الدفعات من ${origin} مغلفة داخل بطانات عازلة للرطوبة من نوع GrainPro داخل أكياس خيش قابلة للتنفس.`,
        },
        {
          question: `هل تتوفر مواصفات التركيب والتهوية لخطوط التحميص؟`,
          answer: `نعم، استخدم زر طلب عرض سعر لتنسيق المخططات الفنية أو عينات الفحص مع فريق ${brand}.`,
        },
        {
          question: `ما هو الحد الأدنى لطلبات المحامص التجارية؟`,
          answer: `تبدأ أسعار المحامص من ${moqLabel} مع خيارات الشحن بالحاويات أو الطبليات المجمعة.`,
        },
      ],
    },
    furniture: {
      overviewSuffix:
        'مصممة لتحمل الاستخدام المكثف في المقاهي والفنادق مع دمج الصلابة الخشبية والبورسلين المحتفظ بحرارة المشروبات وسهولة التعقيم اليومي.',
      technicalRows: [
        { label: 'التحمل التجاري', value: 'معتمدة للاستخدام الفندقي والمقاهي المكثف' },
        { label: 'العناية اليومية', value: 'منظف متعادل غير كاشط لحفظ السطح' },
        { label: 'التغليف للتصدير', value: 'صناديق مقسمة وطبليات محمية الزوايا' },
      ],
      usageTips: [
        'سخن أكواب الكابتشينو الخزفية فوق سطح آلة الإسبريسو لمدة 10 دقائق قبل التقديم.',
        'اضبط قواعد توازن الطاولات فور تركيبها على البلاط أو الخشب.',
        'عالج الأسطح الخشبية فصلياً بزيت شمع العسل الغذائي لصد البقع.',
        'رتب الأكواب الورقية بعيداً عن مصادر البخار المباشر للحفاظ على صلابتها.',
      ],
      faqs: ({ name, moqLabel }) => [
        {
          question: `هل يناسب ${name} التشغيل اليومي المكثف في المقاهي؟`,
          answer: `نعم، يتحمل البورسلين المزجج أكثر من 2,000 دورة غسيل تجارية، وتلتزم المقاعد والطاولات بمعايير الضيافة الصارمة.`,
        },
        {
          question: `هل يمكن دمج تجهيزات الجلوس مع معدات المقهى في طلب واحد؟`,
          answer: `نعم، تبدأ باقات التجهيز من ${moqLabel} مع إمكانية دمجها مع آلات الإسبريسو والمطاحن.`,
        },
        {
          question: `كيف تتم حماية الخزف والأثاث أثناء الشحن الدولي؟`,
          answer: `يُشحن الخزف في فواصل كرتونية ممتصة للصدمات بينما يُغلف الأثاث بأغطية حماية فوق طبليات تجارية.`,
        },
      ],
    },
    spares: {
      overviewSuffix:
        'قطع غيار وصيانة وقائية بمواصفات المصنع لاستعادة ضغط الضخ وإحكام حشوات المجموعة وتوازي التروس في المعدات التجارية.',
      technicalRows: [
        { label: 'جودة الخامات', value: 'سيليكون غذائي NSF ونحاس خالي من الرصاص وتيتانيوم TiN' },
        { label: 'دورة الصيانة الوقائية', value: 'استبدال الحشوات والشبكات كل 6–12 شهراً' },
        { label: 'أولوية الشحن الفني', value: 'شحن خلال 24 ساعة لفرق الصيانة والمقاهي' },
      ],
      usageTips: [
        'ليّن الحشوة المطاطية القديمة بالماء الدافئ قبل إزالتها حتى لا يتخدش مقعد المجموعة الكرومي.',
        'ضع مسحة خفيفة جداً من شحم السيليكون الغذائي على الحافة العلوية للحشوة الجديدة.',
        'افحص ضغط المضخة عند 9.0 بار بمقياس البورتافلتر بعد استبدال المضخة الدوارة.',
        'نظف خيوط البراغي من بقايا البن قبل شد تروس الطحن الجديدة بالتبادل.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `كيف أتأكد من توافق ${name} مع جهازي؟`,
          answer: `راجع خانة التوافق أعلاه؛ تطابق القطع مقاسات ${brand} و E61 القياسية (8.5 مم وحشوات 64 مم).`,
        },
        {
          question: `كل متى يجب استبدال حشوات مجموعة التحضير؟`,
          answer: `يُنصح للمقاهي عالية التشغيل بتغيير حشوات السيليكون كل 6 أشهر وفحص شبكات التشتيت أسبوعياً.`,
        },
        {
          question: `هل تتوفر أسعار الجملة لفنيي الصيانة؟`,
          answer: `نعم، تتفعل خصومات مجموعات الصيانة من ${moqLabel} مع شحن أولوية سريع.`,
        },
      ],
    },
  },
  fr: {
    beans: {
      overviewSuffix:
        'Conditionné sous protection barrière à valve unidirectionnelle avec traçabilité de lot pour préserver les huiles aromatiques en espresso professionnel comme en extraction douce.',
      technicalRows: [
        { label: 'Eau Recommandée', value: '50 – 85 ppm TDS · pH 6,8 – 7,2' },
        { label: 'Repos Post-Torréfaction', value: '7 – 14 jours pour un dégazage optimal' },
        { label: 'Conservation (Fermé)', value: '12 mois au sec et à l’abri de la lumière (<22°C)' },
      ],
      usageTips: [
        'Moulez les grains juste avant l’infusion pour préserver les arômes floraux et sucrés.',
        'En espresso : visez 18 g de mouture pour 36–40 g en tasse en 27–31 secondes à 93°C.',
        'En méthode douce V60 : utilisez un ratio 1:16 (15 g pour 240 ml d’eau à 92–94°C).',
        'Refermez hermétiquement le sachet à valve loin des sources de vapeur ou de chaleur.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `Quelles méthodes conviennent le mieux à ${name} ?`,
          answer: `Ce lot ${brand} issu de ${origin} excelle sur machine espresso commerciale 9 bars comme en cafetière filtre ou V60 selon la finesse de mouture choisie.`,
        },
        {
          question: `Comment conserver les grains pour préserver la crema ?`,
          answer: `Gardez-les dans leur sachet opaque à valve à 18–22°C et évitez de congeler les sacs d’usage quotidien.`,
        },
        {
          question: `Proposez-vous des tarifs professionnels CHR sur ${name} ?`,
          answer: `Oui, le tarif gros s’active dès ${moqLabel} et les devis multi-palettes sont traités via demande de devis ou WhatsApp +212 714 640 107.`,
        },
      ],
    },
    ground: {
      overviewSuffix:
        'Mouture industrielle de précision assurant une perméabilité régulière en porte-filtre, cafetière italienne Moka, Ibrik ou filtre.',
      technicalRows: [
        { label: 'Granulométrie', value: 'Mouture calibrée uniforme sans fines excessives' },
        { label: 'Température d’Infusion', value: '91°C – 94°C avec eau filtrée peu calcaire' },
        { label: 'Protection Arômes', value: 'Conditionnement sous gaz neutre ou vide' },
      ],
      usageTips: [
        'Consommez dans les 3 à 4 semaines après ouverture pour conserver la rondeur en tasse.',
        'Adaptez la dose au panier filtre correspondant exactement à la mouture indiquée.',
        'Préchauffez tasses et porte-filtres avant chaque extraction.',
        'Conservez le paquet entamé dans une boîte hermétique opaque tempérée.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `${name} convient-il aux machines espresso et Moka ?`,
          answer: `Oui, ${brand} moud cette origine ${origin} selon la tolérance indiquée pour éviter tout sur-tassement ou sous-extraction.`,
        },
        {
          question: `Combien de temps reste-t-il frais après ouverture ?`,
          answer: `En boîte hermétique à l’abri de l’humidité, l’équilibre aromatique reste optimal 3 à 4 semaines.`,
        },
        {
          question: `Le tarif grossiste hôtelier est-il disponible ?`,
          answer: `Oui, à partir de ${moqLabel} avec facturation multi-devises et expédition internationale suivie.`,
        },
      ],
    },
    capsules: {
      overviewSuffix:
        'Capsules hermétiques rincées à l’azote conçues pour résister à 15–19 bars de pression tout en générant une crema dense et régulière.',
      technicalRows: [
        { label: 'Plage de Pression', value: 'Compatible chambres d’extraction 9 – 19 bars' },
        { label: 'Volumes Conseillés', value: '25 ml Ristretto · 40 ml Espresso · 110 ml Lungo' },
        { label: 'Opercule Barrière', value: 'Conservation des huiles torréfiées 12–18 mois' },
      ],
      usageTips: [
        'Effectuez une purge à blanc de 2 secondes avant d’insérer la capsule.',
        'Détartrez la machine toutes les 200 extractions avec une solution tamponnée.',
        'Servez dans une tasse en porcelaine préchauffée de 60–90 ml.',
        'Recyclez les capsules en aluminium via les filières locales dédiées.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `Avec quelles machines ${name} est-il compatible ?`,
          answer: `Consultez le format indiqué ci-dessus : ${brand} conçoit ce format pour les systèmes Original, Vertuo ou K-Cup spécifiés.`,
        },
        {
          question: `Existe-t-il des cartons B2B pour bureaux et hôtels ?`,
          answer: `Oui, les remises volume démarrent à ${moqLabel} dans le panier ou sur devis.`,
        },
        {
          question: `Ces produits sont-ils 100 % sans alcool ?`,
          answer: `Oui, l’intégralité du catalogue CENTER CAFFE est garantie 100 % sans alcool.`,
        },
      ],
    },
    instant: {
      overviewSuffix:
        'Solubles lyophilisés ou micro-moulus à basse température préservant les arômes torréfiés avec dissolution instantanée à chaud comme à froid.',
      technicalRows: [
        { label: 'Solubilité', value: 'Dissolution rapide dans eau à 80–90°C ou lait froid' },
        { label: 'Humidité Résiduelle', value: 'Inférieure à 3,5 % pour une longue tenue' },
        { label: 'DLUO Usine', value: '24 mois en pot ou étui scellé' },
      ],
      usageTips: [
        'Dissolvez 2 g dans 30 ml d’eau tiède avant d’ajouter glaçons et lait froid.',
        'Utilisez une eau à 85°C plutôt qu’à ébullition pour éviter toute amertume.',
        'Servez toujours avec une cuillère parfaitement sèche.',
        'Idéal pour hôtellerie, bureaux et boissons glacées rapides.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `${name} se dissout-il dans le lait froid ?`,
          answer: `Oui, les cristaux ${brand} se diluent immédiatement dans un fond d’eau tempérée avant glaçage.`,
        },
        {
          question: `Quelle est sa durée de stockage ?`,
          answer: `18 à 24 mois non ouvert à température ambiante inférieure à 25°C.`,
        },
        {
          question: `Comment commander en gros pour l’hôtellerie ?`,
          answer: `Basculez sur l’onglet Grossiste dès ${moqLabel} ou demandez un devis transport.`,
        },
      ],
    },
    machines: {
      overviewSuffix:
        'Thermique commerciale haute capacité conçue pour enchaîner les boissons chaudes sans chute de température ni de pression vapeur.',
      technicalRows: [
        { label: 'Filtration d’Eau Requise', value: 'Cartouche charbon 0,5–1 µm + adoucisseur' },
        { label: 'Pression de Service', value: 'Calibrée à 9,0 bars sur pompe rotative' },
        { label: 'Support & Garantie', value: 'Check-list technicien & garantie pièces 12 mois' },
      ],
      usageTips: [
        'Laissez chauffer 18 à 25 minutes le matin afin de stabiliser la masse thermique.',
        'Raccordez impérativement un filtre adoucisseur (50–80 ppm) en amont.',
        'Purgez et essuyez la buse vapeur avant et immédiatement après chaque mousse de lait.',
        'Effectuez un backflush quotidien en fin de service avec détergent adapté.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `Quels raccordements prévoir pour ${name} ?`,
          answer: `Consultez la puissance et plomberie ci-dessus : les machines ${brand} intègrent alimentation 220–240V et raccord 3/8" BSP.`,
        },
        {
          question: `Soutient-elle le rythme d’un coffee shop très fréquenté ?`,
          answer: `Oui, ses chaudières indépendantes et pompe rotative maintiennent une extraction continue aux heures de pointe.`,
        },
        {
          question: `Comment s’organise la livraison sur palette ?`,
          answer: `Expédition en caisse bois export ISPM-15 dès ${moqLabel} avec assistance WhatsApp +212 714 640 107.`,
        },
      ],
    },
    grinders: {
      overviewSuffix:
        'Meules de précision à très faible rétention et réglage micrométrique continu pour s’adapter rapidement aux variations climatiques.',
      technicalRows: [
        { label: 'Réglage', value: 'Collier micrométrique sans palier' },
        { label: 'Sécurité Moteur', value: 'Protection thermique intégrée' },
        { label: 'Entretien', value: 'Nettoyage chambre de broyage tous les 25 kg' },
      ],
      usageTips: [
        'Resserrez toujours les meules moteur tournant ou trémie vide.',
        'Purgez 3 à 5 g après chaque changement important de granulométrie.',
        'Videz la trémie en fin de journée si les grains sont très huileux.',
        'Utilisez des pastilles nettoyantes alimentaires chaque mois.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `Comment calibrer ${name} rapidement ?`,
          answer: `Procédez par micro-ajustements puis purgez 3–4 g pour cibler un ratio 1:2 en 27–30 secondes.`,
        },
        {
          question: `Quelle est la durée de vie des meules ?`,
          answer: `400 à 600 kg en acier trempé et plus de 2 000 kg avec revêtement titane TiN.`,
        },
        {
          question: `Proposez-vous des tarifs pro ${brand} ?`,
          answer: `Oui, tarif grossiste dès ${moqLabel} en versions EU 230V ou US 115V.`,
        },
      ],
    },
    accessories: {
      overviewSuffix:
        'Accessoires barista ergonomiques en acier inoxydable 304, verre borosilicate ou silicone alimentaire pour standardiser la préparation.',
      technicalRows: [
        { label: 'Contact Alimentaire', value: 'Inox 304 sans BPA et verre borosilicate' },
        { label: 'Entretien', value: 'Lavage doux tiède et séchage immédiat' },
        { label: 'Standard', value: 'Ergonomie 58,5 mm et précision 0,1 g' },
      ],
      usageTips: [
        'Répartissez uniformément la mouture avant un tassage bien droit.',
        'Protégez la balance de précision sur un tapis silicone sec.',
        'Versez en spirales lentes à 4–5 cm du lit de café avec la bouilloire col de cygne.',
        'Détartrez mensuellement la bouilloire pour préserver la sonde.',
      ],
      faqs: ({ name, moqLabel }) => [
        {
          question: `${name} est-il compatible avec le standard commercial ?`,
          answer: `Oui, la géométrie 58,5 mm s’adapte aux groupes commerciaux classiques.`,
        },
        {
          question: `La balance inclut-elle un minuteur d’extraction ?`,
          answer: `Oui, précision à 0,1 g avec tare automatique et chronomètre intégré.`,
        },
        {
          question: `Commandes groupées pour centres de formation ?`,
          answer: `Disponibles dès ${moqLabel} en conditionnement mousse anti-choc.`,
        },
      ],
    },
    ingredients: {
      overviewSuffix:
        'Formulations barista 100 % sans alcool étudiées pour se mêler sans trancher dans le lait chaud, le tonique pétillant ou les boissons glacées.',
      technicalRows: [
        { label: 'Statut Sans Alcool', value: 'Formule 100 % sans alcool (0,0 % ABV)' },
        { label: 'Dosage Bar', value: 'Compatible pompes 7,5 ml et 10 ml' },
        { label: 'Conservation', value: 'Lieu frais sec ; réfrigérer après ouverture si indiqué' },
      ],
      usageTips: [
        'Mélangez le sirop ou concentré dans l’espresso chaud avant le lait ou l’eau pétillante.',
        'Standardisez 15–20 ml de sirop par boisson de 350 ml.',
        'Tamisez le matcha et fouettez à 78°C avant de verser sur glaçons.',
        'Secouez bien les laits végétaux barista bien frais à 4°C avant émulsion.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `${name} est-il totalement sans alcool ?`,
          answer: `Oui, chaque formule ${brand} de notre catalogue est strictement à 0,0 % d’alcool.`,
        },
        {
          question: `Ces produits caillent-ils dans l’espresso acide ?`,
          answer: `Non, ils sont stabilisés pour les origines vives comme pour les laits végétaux.`,
        },
        {
          question: `Quel est le minimum grossiste ?`,
          answer: `Tarifs CHR dès ${moqLabel} avec livraison rapide.`,
        },
      ],
    },
    roasting: {
      overviewSuffix:
        'Lots de café vert et équipements industriels contrôlés pour l’activité de l’eau (<0,60 aw) et la régularité thermique des torréfacteurs.',
      technicalRows: [
        { label: 'Activité de l’Eau', value: '0,52 – 0,58 aw sous doublure GrainPro' },
        { label: 'Standard Qualité', value: 'Tri rigoureux sans défauts primaires' },
        { label: 'Traçabilité', value: 'Récolte, humidité et bordereau export' },
      ],
      usageTips: [
        'Refermez hermétiquement le sac GrainPro entre chaque prélèvement.',
        'Préchauffez le tambour en fonte 45 minutes avant la première charge.',
        'Suivez le point de retournement, premier crack et 15–20 % de développement.',
        'Nettoyez bac refroidisseur et cyclone à pellicules chaque jour.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `Comment la qualité ${name} est-elle protégée en transit ?`,
          answer: `Les sacs de ${origin} intègrent une barrière hermétique GrainPro contre l’humidité.`,
        },
        {
          question: `Des fiches d’installation ${brand} sont-elles fournies ?`,
          answer: `Oui, via le bouton Demander un Devis ci-dessus.`,
        },
        {
          question: `Volume minimum grossiste ?`,
          answer: `Dès ${moqLabel} en palette ou conteneur.`,
        },
      ],
    },
    furniture: {
      overviewSuffix:
        'Mobilier et arts de la table CHR conçus pour un usage intensif alliant bois massif, porcelaine vitrifiée et hygiène simplifiée.',
      technicalRows: [
        { label: 'Qualité CHR', value: 'Normes professionnelles hôtellerie-restauration' },
        { label: 'Nettoyage', value: 'Détergent neutre non abrasif' },
        { label: 'Conditionnement', value: 'Palettes protégées et cartons alvéolés' },
      ],
      usageTips: [
        'Préchauffez les tasses en porcelaine 10 minutes sur le chauffe-tasses.',
        'Vérifiez les patins de mise à niveau après installation.',
        'Nourrissez le chêne massif trimestriellement à la cire alimentaire.',
        'Stockez les gobelets kraft loin des jets de vapeur directs.',
      ],
      faqs: ({ name, moqLabel }) => [
        {
          question: `${name} supporte-t-il un usage café intensif ?`,
          answer: `Oui, porcelaine prévue pour plus de 2 000 cycles lave-vaisselle pro et mobilier certifié.`,
        },
        {
          question: `Peut-on grouper avec les machines ?`,
          answer: `Oui, packs ouverture dès ${moqLabel}.`,
        },
        {
          question: `Comment sont protégées les tasses à l’expédition ?`,
          answer: `Cartons compartimentés et palettes filmées.`,
        },
      ],
    },
    spares: {
      overviewSuffix:
        'Pièces d’origine et kits de révision préventive pour restaurer débit, étanchéité des groupes et parallélisme des meules.',
      technicalRows: [
        { label: 'Matériaux Certifiés', value: 'Silicone NSF, laiton sans plomb et acier TiN' },
        { label: 'Fréquence Révision', value: 'Remplacement joints & douchettes tous les 6–12 mois' },
        { label: 'Expédition Express', value: 'Départ sous 24h pour ateliers techniques' },
      ],
      usageTips: [
        'Ramollissez les anciens joints durcis avant extraction pour préserver le chrome.',
        'Appliquez une fine pellicule de graisse silicone alimentaire sur le haut du joint.',
        'Contrôlez la pression à 9,0 bars au manomètre après montage pompe.',
        'Nettoyez les filetages avant serrage croisé des meules.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `Compatibilité de ${name} ?`,
          answer: `Conforme aux standards ${brand} et groupes E61 / porte-meules 64 mm.`,
        },
        {
          question: `À quelle fréquence changer les joints de groupe ?`,
          answer: `Tous les 6 mois en établissement à fort débit.`,
        },
        {
          question: `Tarifs pour techniciens SAV ?`,
          answer: `Remises lots à partir de ${moqLabel}.`,
        },
      ],
    },
  },
  es: {
    beans: {
      overviewSuffix:
        'Envasado con válvula unidireccional de barrera y trazabilidad de lote para preservar aromas florales y dulzor tanto en barra espresso como en métodos filtrados.',
      technicalRows: [
        { label: 'Química de Agua Ideal', value: '50 – 85 ppm TDS · pH 6,8 – 7,2' },
        { label: 'Reposo Post-Tueste', value: '7 – 14 días para desgasificación óptima' },
        { label: 'Conservación', value: '12 meses en lugar fresco y seco (<22°C)' },
      ],
      usageTips: [
        'Muele el grano justo antes de preparar para retener aromas volátiles.',
        'Para espresso: parte de 18 g en seco para 36–40 g en taza en 27–31 s a 93°C.',
        'Para filtro V60: aplica ratio 1:16 (15 g de café y 240 ml de agua a 92–94°C).',
        'Cierra firmemente la bolsa lejos de vapor o luz solar directa.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `¿Qué métodos van mejor con ${name}?`,
          answer: `Este lote ${brand} de ${origin} rinde excelente tanto en espresso comercial a 9 bares como en V60 o prensa ajustando la molienda.`,
        },
        {
          question: `¿Cómo conservar el grano para mantener la crema?`,
          answer: `En su bolsa opaca con válvula entre 18 y 22°C sin congelar las bolsas de consumo diario.`,
        },
        {
          question: `¿Hay precios mayoristas para cafeterías?`,
          answer: `Sí, tarifas B2B automáticas desde ${moqLabel} o mediante cotización directa por WhatsApp +212 714 640 107.`,
        },
      ],
    },
    ground: {
      overviewSuffix:
        'Molienda calibrada industrialmente para extracción uniforme en portafiltros espresso, cafeteras Moka, Ibrik turco y cafeteras de goteo.',
      technicalRows: [
        { label: 'Uniformidad de Molienda', value: 'Corte comercial calibrado sin finos excesivos' },
        { label: 'Temperatura del Agua', value: '91°C – 94°C con agua de baja dureza' },
        { label: 'Sellado de Aroma', value: 'Envase al vacío o atmósfera protectora' },
      ],
      usageTips: [
        'Consumir en 3–4 semanas tras abrir para mantener crema y cuerpo.',
        'Ajusta la dosis a la capacidad exacta del filtro según la molienda indicada.',
        'Precalienta tazas y portafiltros antes de iniciar la extracción.',
        'Guarda el café en un bote opaco hermético lejos de la humedad.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `¿Sirve ${name} para máquina espresso y cafetera italiana?`,
          answer: `Sí, ${brand} muele este origen ${origin} con la granulometría indicada para evitar canales.`,
        },
        {
          question: `¿Cuánto dura fresco una vez abierto?`,
          answer: `Hasta 3–4 semanas en recipiente hermético sin humedad.`,
        },
        {
          question: `¿Venden cajas mayoristas para hostelería?`,
          answer: `Sí, precios desde ${moqLabel} con envío internacional asegurado.`,
        },
      ],
    },
    capsules: {
      overviewSuffix:
        'Cápsulas selladas con nitrógeno diseñadas para soportar presiones de 15–19 bares generando una crema densa y estable.',
      technicalRows: [
        { label: 'Presión de Extracción', value: 'Sistemas compatibles de 9 – 19 bares' },
        { label: 'Medidas Recomendadas', value: '25 ml Ristretto · 40 ml Espresso · 110 ml Lungo' },
        { label: 'Sellado Hermético', value: 'Conserva aceites tostados 12–18 meses' },
      ],
      usageTips: [
        'Purga agua 2 segundos antes de insertar la cápsula para templar el grupo.',
        'Descalcifica cada 200 bebidas con solución desincrustante segura.',
        'Sirve en taza precalentada de porcelana gruesa de 60–90 ml.',
        'Recicla las cápsulas de aluminio en los puntos correspondientes.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `¿Qué máquinas aceptan ${name}?`,
          answer: `Consulta el formato en la tabla superior: ${brand} fabrica estas cápsulas para Original, Vertuo o K-Cup según ficha.`,
        },
        {
          question: `¿Hay cajas B2B para oficinas y hoteles?`,
          answer: `Sí, tarifas mayoristas desde ${moqLabel}.`,
        },
        {
          question: `¿Son 100 % libres de alcohol?`,
          answer: `Sí, todo el catálogo de CENTER CAFFE es 100 % sin alcohol.`,
        },
      ],
    },
    instant: {
      overviewSuffix:
        'Liofilizado a baja temperatura para preservar el perfil aromático con disolución instantánea tanto en bebidas calientes como frías.',
      technicalRows: [
        { label: 'Solubilidad', value: 'Disolución rápida en agua a 80–90°C o leche fría' },
        { label: 'Humedad Máxima', value: 'Inferior al 3,5 % contra apelmazamiento' },
        { label: 'Caducidad', value: '24 meses sellado en ambiente seco' },
      ],
      usageTips: [
        'Disuelve 2 g en 30 ml de agua tibia antes de verter hielo y leche fría.',
        'Evita agua hirviendo a 100°C; usar 85°C conserva mejor el dulzor.',
        'Utiliza siempre una cuchara seca dentro del frasco.',
        'Ideal para cafetería rápida, oficinas y habitaciones de hotel.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `¿${name} se disuelve bien en bebidas frías?`,
          answer: `Sí, los gránulos de ${brand} se disuelven al instante en un poco de agua templada antes del hielo.`,
        },
        {
          question: `¿Cuánto dura almacenado?`,
          answer: `Entre 18 y 24 meses cerrado en ambiente seco por debajo de 25°C.`,
        },
        {
          question: `¿Cómo comprar por cajas mayoristas?`,
          answer: `Selecciona la tarifa mayorista desde ${moqLabel} o solicita cotización por WhatsApp.`,
        },
      ],
    },
    machines: {
      overviewSuffix:
        'Ingeniería térmica comercial diseñada para mantener temperatura constante entre servicios continuos y facilitar el mantenimiento técnico.',
      technicalRows: [
        { label: 'Filtración Obligatoria', value: 'Carbón 0,5–1 µm + descalcificador comercial' },
        { label: 'Presión Nominal', value: 'Calibrada a 9,0 bares mediante bomba rotativa' },
        { label: 'Documentación', value: 'Lista de verificación técnica y soporte 12 meses' },
      ],
      usageTips: [
        'Deja calentar 18–25 minutos al abrir la barra para estabilizar los grupos.',
        'Instala filtración previa regulada (50–80 ppm de dureza total).',
        'Purga la lanza de vapor 1 segundo antes y después de texturizar leche.',
        'Realiza lavado ciego diario (backflush) al cierre con detergente cafetero.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `¿Qué tomas requiere ${name}?`,
          answer: `Revisa las especificaciones eléctricas e hidráulicas arriba; ${brand} despacha unidades 220–240V con toma estándar 3/8" BSP.`,
        },
        {
          question: `¿Aguanta turnos de alta demanda?`,
          answer: `Sí, sus calderas independientes y bomba rotativa evitan caídas de presión.`,
        },
        {
          question: `¿Cómo se envía a cafeterías?`,
          answer: `En cajón de madera ISPM-15 desde ${moqLabel} con soporte por WhatsApp +212 714 640 107.`,
        },
      ],
    },
    grinders: {
      overviewSuffix:
        'Diseñado para molienda uniforme con retención mínima y ajuste micrométrico continuo ante cambios diarios de humedad.',
      technicalRows: [
        { label: 'Ajuste', value: 'Anillo micrométrico continuo sin pasos fijos' },
        { label: 'Protección', value: 'Corte térmico de seguridad en motor' },
        { label: 'Limpieza', value: 'Cepillado de cámara cada 25 kg' },
      ],
      usageTips: [
        'Ajusta hacia molienda más fina siempre con las fresas girando o vacías.',
        'Purga 3–5 g tras cada ajuste significativo antes de medir tiempos.',
        'Vacía la tolva por la noche si trabajas tuestes muy aceitosos.',
        'Limpia mensualmente con pastillas alimentarias específicas para molinos.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `¿Cómo calibrar ${name}?`,
          answer: `Haz microajustes, purga 3–4 g y busca un ratio 1:2 en 27–30 segundos.`,
        },
        {
          question: `¿Vida útil de las fresas?`,
          answer: `400–600 kg en acero templado y más de 2.000 kg en fresas recubiertas de titanio TiN.`,
        },
        {
          question: `¿Descuentos para cadenas?`,
          answer: `Tarifas ${brand} desde ${moqLabel} en versión 230V o 115V.`,
        },
      ],
    },
    accessories: {
      overviewSuffix:
        'Herramientas calibradas en acero inoxidable 304, vidrio borosilicato y silicona alimentaria para estandarizar la barra.',
      technicalRows: [
        { label: 'Seguridad Alimentaria', value: 'Sin BPA · Acero 304 y borosilicato' },
        { label: 'Limpieza', value: 'Lavar con detergente suave y secar al instante' },
        { label: 'Medida Barista', value: 'Estándar comercial 58,5 mm y precisión 0,1 g' },
      ],
      usageTips: [
        'Distribuye el café molido nivelado antes de prensar recto con ~15 kg.',
        'Mantén la báscula seca sobre base de silicona y calíbrala mensualmente.',
        'Con la tetera cuello de cisne, vierte en espiral a 4–5 cm de la cama.',
        'Descalcifica la tetera mensualmente para proteger el sensor.',
      ],
      faqs: ({ name, moqLabel }) => [
        {
          question: `¿Es compatible ${name} con máquinas comerciales?`,
          answer: `Sí, cumple la tolerancia comercial estándar de 58,5 mm.`,
        },
        {
          question: `¿La báscula incluye temporizador?`,
          answer: `Sí, resolución de 0,1 g con tara y cronómetro automático.`,
        },
        {
          question: `¿Packs para academias barista?`,
          answer: `Precios por volumen desde ${moqLabel}.`,
        },
      ],
    },
    ingredients: {
      overviewSuffix:
        'Fórmulas barista 100 % sin alcohol concebidas para integrarse sin cortarse tanto en leche vaporizada como en tónicas frías y mocktails.',
      technicalRows: [
        { label: 'Garantía Sin Alcohol', value: '100 % libre de alcohol (0,0 % ABV)' },
        { label: 'Dosificación', value: 'Compatible con bombas de 7,5 ml y 10 ml' },
        { label: 'Almacenamiento', value: 'Estante fresco; refrigerar cold brew tras abrir' },
      ],
      usageTips: [
        'Disuelve el sirope en el espresso caliente antes de añadir leche o tónica.',
        'Mantén dosis estándar de 15–20 ml por bebida de 350 ml.',
        'Tamiza 2 g de matcha en 60 ml de agua a 78°C y bate antes de servir con hielo.',
        'Agita bien las bebidas vegetales barista frías a 4°C antes de vaporizar.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `¿Son 100 % libres de alcohol?`,
          answer: `Sí, toda la línea ${brand} es 0,0 % alcohol.`,
        },
        {
          question: `¿Se cortan con espressos ácidos?`,
          answer: `No, están estabilizadas para orígenes de especialidad y leches vegetales.`,
        },
        {
          question: `¿Pedido mínimo mayorista?`,
          answer: `Desde ${moqLabel} con envío internacional directo.`,
        },
      ],
    },
    roasting: {
      overviewSuffix:
        'Café verde y maquinaria de tueste verificados por humedad y actividad de agua (<0,60 aw) para repetibilidad de curva.',
      technicalRows: [
        { label: 'Actividad de Agua', value: '0,52 – 0,58 aw con barrera GrainPro' },
        { label: 'Control de Calidad', value: 'Grado especialidad sin defectos primarios' },
        { label: 'Documentación', value: 'Trazabilidad de cosecha y humedad' },
      ],
      usageTips: [
        'Cierra herméticamente el liner GrainPro tras tomar muestras.',
        'Precalienta el tambor de hierro fundido 45 minutos antes de cargar.',
        'Registra punto de giro, primer crack y tiempo de desarrollo (15–20 %).',
        'Aspira el ciclón de cascarilla y bandeja diariamente.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `¿Cómo se protege ${name} en transporte marítimo?`,
          answer: `Los sacos de ${origin} incluyen bolsa interna hermética GrainPro.`,
        },
        {
          question: `¿Entregan planos técnicos ${brand}?`,
          answer: `Sí, mediante el botón Solicitar Cotización.`,
        },
        {
          question: `¿Mínimo comercial B2B?`,
          answer: `A partir de ${moqLabel}.`,
        },
      ],
    },
    furniture: {
      overviewSuffix:
        'Equipamiento de sala HoReCa diseñado para alto tráfico con porcelana vitrificada retentora de calor y maderas tratadas.',
      technicalRows: [
        { label: 'Uso Comercial', value: 'Certificación hostelera de alto tráfico' },
        { label: 'Mantenimiento', value: 'Limpiador neutro suave no abrasivo' },
        { label: 'Embalaje', value: 'Cajas compartimentadas y pallets protegidos' },
      ],
      usageTips: [
        'Templa las tazas 10 minutos sobre la máquina espresso.',
        'Nivela los pies ajustables de las mesas tras ubicarlas.',
        'Nutre la madera maciza trimestralmente con cera alimentaria.',
        'Guarda vasos de papel lejos de salidas de vapor.',
      ],
      faqs: ({ name, moqLabel }) => [
        {
          question: `¿Resiste ${name} lavavajillas comerciales?`,
          answer: `Sí, porcelana vitrificada para más de 2.000 ciclos.`,
        },
        {
          question: `¿Puedo agrupar con máquinas de café?`,
          answer: `Sí, desde ${moqLabel}.`,
        },
        {
          question: `¿Cómo se protege la cerámica en tránsito?`,
          answer: `Divisores anti-impacto y paletizado seguro.`,
        },
      ],
    },
    spares: {
      overviewSuffix:
        'Recambios con tolerancia OEM para recuperar estanqueidad del grupo, caudal de bomba y precisión de molido.',
      technicalRows: [
        { label: 'Materiales', value: 'Silicona alimentaria NSF, latón sin plomo y TiN' },
        { label: 'Ciclo Preventivo', value: 'Cambiar juntas y duchas cada 6–12 meses' },
        { label: 'Envío Técnico', value: 'Despacho prioritario en 24h' },
      ],
      usageTips: [
        'Ablanda juntas viejas antes de retirarlas para no rayar el cromo.',
        'Aplica mínima grasa alimentaria de silicona en el borde superior.',
        'Verifica presión a 9,0 bares tras sustituir bombas rotativas.',
        'Limpia roscas de restos de café antes de montar fresas.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `¿Compatibilidad de ${name}?`,
          answer: `Compatible con estándares ${brand} y grupos E61 / fresas 64 mm.`,
        },
        {
          question: `¿Cada cuánto cambiar juntas de grupo?`,
          answer: `Cada 6 meses en barras de alto volumen.`,
        },
        {
          question: `¿Descuentos para técnicos?`,
          answer: `Desde ${moqLabel} con envío urgente.`,
        },
      ],
    },
  },
  de: {
    beans: {
      overviewSuffix:
        'Aromaversiegelt mit Einweg-Schutzventil und chargenreiner Herkunftsrückverfolgbarkeit für klare Florale Noten in Filterkaffee und gewerblichem Espresso.',
      technicalRows: [
        { label: 'Empfohlene Wasserhärte', value: '50 – 85 ppm TDS · pH 6,8 – 7,2' },
        { label: 'Ruhezeit nach Röstung', value: '7 – 14 Tage für ideales Ausgasen' },
        { label: 'Haltbarkeit (ungeöffnet)', value: '12 Monate kühl und trocken (<22°C)' },
      ],
      usageTips: [
        'Erst direkt vor dem Brühen mahlen, um feine Aromastoffe zu bewahren.',
        'Espresso-Basisrezept: 18 g Mehl auf 36–40 g Bezug in 27–31 s bei 93°C.',
        'Filter V60: 1:16 Brühverhältnis (15 g Kaffee auf 240 ml Wasser bei 92–94°C).',
        'Ventilbeutel nach Gebrauch fest verschließen und vor Dampf schützen.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `Für welche Brühmethoden eignet sich ${name}?`,
          answer: `Diese ${brand}-Röstung aus ${origin} liefert mit passendem Mahlgrad sowohl im 9-bar-Siebträger als auch im Handfilter hervorragende Ergebnisse.`,
        },
        {
          question: `Wie lagere ich die Bohnen für beste Crema?`,
          answer: `Im blickdichten Ventilbeutel bei 18–22°C aufbewahren; angebrochene Tagespackungen nicht einfrieren.`,
        },
        {
          question: `Gibt es Großhandelspreise für Cafés?`,
          answer: `Ja, B2B-Konditionen greifen automatisch ab ${moqLabel} oder über ein Angebot via WhatsApp +212 714 640 107.`,
        },
      ],
    },
    ground: {
      overviewSuffix:
        'Präzisionsvermahlen für gleichmäßige Durchströmung in Siebträgern, Herdkocher-Mokkakanne, Cezve und Filtermaschinen.',
      technicalRows: [
        { label: 'Mahlgradkonstanz', value: 'Kalibrierter Gewerbemahlgrad mit wenig Staub' },
        { label: 'Brühtemperatur', value: '91°C – 94°C mit entkalktem Brühwasser' },
        { label: 'Aromaverschluss', value: 'Schutzgas- oder Vakuumverpackung' },
      ],
      usageTips: [
        'Nach dem Öffnen binnen 3–4 Wochen verbrauchen.',
        'Füllmenge strikt auf Siebgröße und angegebenen Mahlgrad abstimmen.',
        'Tassen und Siebträger vor dem Bezug stets vorwärmen.',
        'In einer luftdichten Vorratsdose außerhalb des Kühlschranks lagern.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `Passt ${name} sowohl in Siebträger als auch Mokkakannen?`,
          answer: `Ja, ${brand} vermahlt diese ${origin}-Partie exakt auf die angegebene Brühart.`,
        },
        {
          question: `Wie lange bleibt gemahlener Kaffee frisch?`,
          answer: `Luftdicht und trocken gelagert bis zu 3–4 Wochen ohne Qualitätsabfall.`,
        },
        {
          question: `Liefern Sie Kartonware für die Hotellerie?`,
          answer: `Ja, Großhandelskonditionen starten ab ${moqLabel} mit weltweitem Versand.`,
        },
      ],
    },
    capsules: {
      overviewSuffix:
        'Stickstoffversiegelte Kapseln für 15–19 bar Brühdruck mit dichter, feinporiger Haselnuss-Crema.',
      technicalRows: [
        { label: 'Druckbereich', value: 'Geeignet für Brühkammern mit 9 – 19 bar' },
        { label: 'Tassengrößen', value: '25 ml Ristretto · 40 ml Espresso · 110 ml Lungo' },
        { label: 'Frischesiegel', value: 'Schützt Röstöle bis zu 12–18 Monate' },
      ],
      usageTips: [
        'Vor dem Einsetzen 2 Sekunden Leerbezug starten, um den Brühweg vorzuwärmen.',
        'Kapselgerät alle 200 Bezüge schonend entkalken.',
        'Espresso in vorgewärmten 60–90 ml Porzellantassen servieren.',
        'Leere Aluminiumkapseln über das lokale Wertstoffsystem recyceln.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `Für welche Systeme ist ${name} geeignet?`,
          answer: `Siehe Formatangabe oben – ${brand} fertigt passend für Original, Vertuo oder K-Cup.`,
        },
        {
          question: `Gibt es B2B-Kartons für Büros und Hotels?`,
          answer: `Ja, Großhandelspreise beginnen ab ${moqLabel}.`,
        },
        {
          question: `Sind alle Produkte 100 % alkoholfrei?`,
          answer: `Ja, sämtliche Artikel bei CENTER CAFFE sind zu 100 % alkoholfrei.`,
        },
      ],
    },
    instant: {
      overviewSuffix:
        'Schonend gefriergetrocknet für unmittelbare Löslichkeit in heißem Wasser oder gekühlter Milch bei vollem Röstcharakter.',
      technicalRows: [
        { label: 'Löslichkeit', value: 'Sekundenschnell in 80–90°C Wasser oder kalter Milch' },
        { label: 'Restfeuchte', value: 'Unter 3,5 % gegen Verklumpen' },
        { label: 'Mindesthaltbarkeit', value: '24 Monate originalversiegelt' },
      ],
      usageTips: [
        '2 g Granulat zunächst in 30 ml handwarmem Wasser lösen, dann Eis und Milch zugeben.',
        'Kein kochendes 100°C-Wasser verwenden; 85°C bewahrt die natürliche Süße.',
        'Immer einen trockenen Löffel verwenden.',
        'Ideal für Hotelzimmer, Konferenzbereiche und schnelle Eiskaffees.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `Löst sich ${name} für Eiskaffee auch kalt?`,
          answer: `Ja, die feinen ${brand}-Kristalle lösen sich in wenig lauwarmem Wasser sofort auf.`,
        },
        {
          question: `Wie lange haltbar für den Großvorrat?`,
          answer: `18–24 Monate trocken unter 25°C gelagert.`,
        },
        {
          question: `Wie bestellen Büros Großmengen?`,
          answer: `Direkt über den Großhandelstarif ab ${moqLabel} oder per WhatsApp.`,
        },
      ],
    },
    machines: {
      overviewSuffix:
        'Gewerbliche Kessel- und Pumpentechnik für konstante Extraktionstemperatur im Dauerbetrieb und servicefreundlichen Zugang.',
      technicalRows: [
        { label: 'Wasseraufbereitung', value: '0,5–1 µm Aktivkohle + Entkalkerfilter Pflicht' },
        { label: 'Brühdruck', value: 'Werkseitig kalibriert auf 9,0 bar (Rotationspumpe)' },
        { label: 'Gewährleistung', value: '12 Monate gewerbliche Teile-Checkliste & Schaltplan' },
      ],
      usageTips: [
        'Morgens 18–25 Minuten vorwärmen, bis Brühgruppen thermisch stabil sind.',
        'Gewerblichen Wasserenthärter (Zielwert 50–80 ppm) fest vorschalten.',
        'Dampflanzen vor und nach jedem Schäumen kurz abblasen und abwischen.',
        'Abends täglich mit Blindsieb und Kaffeefettlöser rückspülen.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `Welche Anschlüsse benötigt ${name}?`,
          answer: `Gemäß obiger Tabelle liefern wir ${brand}-Geräte für 220–240V Festwasseranschluss (3/8" BSP).`,
        },
        {
          question: `Bleibt die Temperatur in Stoßzeiten stabil?`,
          answer: `Ja, getrennte isolierte Kessel und die Rotationspumpe gewährleisten konstante Bezüge.`,
        },
        {
          question: `Wie erfolgt die Speditionslieferung?`,
          answer: `In ISPM-15 Exportkiste ab ${moqLabel} inkl. WhatsApp-Support +212 714 640 107.`,
        },
      ],
    },
    grinders: {
      overviewSuffix:
        'Minimale Totraum-Retention, homogener Partikelschnitt und stufenlose mikrometrische Einstellung für konstante Rezepturen.',
      technicalRows: [
        { label: 'Mahlgradverstellung', value: 'Stufenloses mikrometrisches Gewinde' },
        { label: 'Motorschutz', value: 'Thermischer Überlastungsschutz integriert' },
        { label: 'Wartungsintervall', value: 'Auspinseln der Mahlkammer alle 25 kg' },
      ],
      usageTips: [
        'Feiner stets nur bei laufendem Motor oder leerer Kammer verstellen.',
        'Nach größeren Mahlgradwechseln 3–5 g auswerfen.',
        'Bohnenbehälter über Nacht bei dunklen Bohnen möglichst entleeren.',
        'Monatlich mit lebensmittelechten Mühlenreinigertabletten reinigen.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `Wie kalibriere ich ${name}?`,
          answer: `In kleinen Mikroschritten verstellen, 3–4 g verwerfen und 1:2 in 27–30 Sekunden anpeilen.`,
        },
        {
          question: `Wie lange halten die Mahlscheiben?`,
          answer: `Gehärteter Stahl ca. 400–600 kg; TiN-beschichtete Scheiben über 2.000 kg.`,
        },
        {
          question: `Gibt es Paketpreise für Cafés?`,
          answer: `Ja, ${brand}-Gewerbepreise starten ab ${moqLabel} für 230V oder 115V.`,
        },
      ],
    },
    accessories: {
      overviewSuffix:
        'Präzisionsgefertigtes Barista-Werkzeug aus 304er Edelstahl, Borosilikatglas und Lebensmittelsilikon für reproduzierbare Zubereitung.',
      technicalRows: [
        { label: 'Lebensmittelechtheit', value: 'BPA-frei, 304 Edelstahl & Borosilikatglas' },
        { label: 'Pflegehinweis', value: 'Warm abspülen und sofort trockenreiben' },
        { label: 'Standardmaß', value: '58,5 mm Profimaß & 0,1 g Waagenauflösung' },
      ],
      usageTips: [
        'Kaffeemehl vor dem geraden Tampen (~15 kg Druck) sauber nivellieren.',
        'Waage mit trockener Silikonmatte nutzen und monatlich kalibrieren.',
        'Mit dem Schwanenhalskessel ruhig aus 4–5 cm Höhe kreisend aufgießen.',
        'Kessel monatlich entkalken, damit der Temperatursensor präzise bleibt.',
      ],
      faqs: ({ name, moqLabel }) => [
        {
          question: `Passt ${name} zu gewerblichen Siebträgern?`,
          answer: `Ja, 58,5 mm entsprechen dem Gastronomie-Standard.`,
        },
        {
          question: `Hat die Waage einen Timer?`,
          answer: `Ja, 0,1 g Genauigkeit samt Auto-Tara und Bezugsuhr.`,
        },
        {
          question: `Gibt es Schulungssets für Barista-Akademien?`,
          answer: `Großpackungen ab ${moqLabel} weltweit lieferbar.`,
        },
      ],
    },
    ingredients: {
      overviewSuffix:
        '100 % alkoholfreie Barista-Zutaten für klumpfreie Löslichkeit in heißer Milch, Tonic Water und kalten Café-Mocktails.',
      technicalRows: [
        { label: 'Alkoholfrei-Garantie', value: '100 % alkoholfrei (0,0 % Vol.)' },
        { label: 'Dosierpumpen', value: 'Passend für 7,5 ml & 10 ml Bar-Pumpen' },
        { label: 'Lagerung', value: 'Trocken & kühl; angebrochene Cold Brews kühlen' },
      ],
      usageTips: [
        'Sirup zuerst im warmen Espresso lösen, bevor kalte Milch oder Tonic folgt.',
        'Konstant 15–20 ml pro 350 ml Getränk dosieren.',
        'Matcha fein sieben, bei 78°C schaumig schlagen und dann auf Eis gießen.',
        'Barista-Pflanzendrinks gut gekühlt (4°C) schütteln und bis max. 65°C schäumen.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `Sind alle Zutaten auf dieser Seite alkoholfrei?`,
          answer: `Ja, jede ${brand}-Rezeptur im CENTER CAFFE Katalog ist 100 % alkoholfrei.`,
        },
        {
          question: `Flockt ${name} bei fruchtigem Espresso aus?`,
          answer: `Nein, pH-gepuffert für Specialty Espresso und Pflanzendrinks.`,
        },
        {
          question: `Mindestmenge für Gastronomiepreise?`,
          answer: `Ab ${moqLabel} weltweit bestellbar.`,
        },
      ],
    },
    roasting: {
      overviewSuffix:
        'Geprüfter Rohkaffee und Industrierösttechnik mit kontrollierter Wasseraktivität (<0,60 aw) für reproduzierbare Röstprofile.',
      technicalRows: [
        { label: 'Wasseraktivität', value: '0,52 – 0,58 aw mit GrainPro-Schutzfolie' },
        { label: 'Qualitätsgrad', value: 'Specialty-Sortierung ohne Primärdefekte' },
        { label: 'Begleitpapiere', value: 'Ernteprotokoll, Feuchtewert & Packliste' },
      ],
      usageTips: [
        'GrainPro-Innenbeutel nach Probenentnahme wieder dicht verschließen.',
        'Gusseisentrommeln 45 Minuten vor der ersten Charge vorheizen.',
        'Turning Point, First Crack und Entwicklungszeit (15–20 % DTR) loggen.',
        'Kühlsieb und Häutchenzyklon täglich aussaugen.',
      ],
      faqs: ({ name, brand, origin, moqLabel }) => [
        {
          question: `Wie bleibt ${name} beim Transport frisch?`,
          answer: `Rohkaffee aus ${origin} lagert in hermetischen GrainPro-Linern.`,
        },
        {
          question: `Gibt es Installationsdatenblätter von ${brand}?`,
          answer: `Ja, über den Button „Angebot anfordern“.`,
        },
        {
          question: `Mindestabnahme für Röstereien?`,
          answer: `Ab ${moqLabel} auf Palette oder per Seefracht.`,
        },
      ],
    },
    furniture: {
      overviewSuffix:
        'Gastronomiegeprüftes Interieur und wärmespeicherndes Hartporzellan für tägliche Belastbarkeit im Cafébetrieb.',
      technicalRows: [
        { label: 'Gastronomie-Norm', value: 'HoReCa-zertifiziert für Dauerbetrieb' },
        { label: 'Reinigung', value: 'Milde, nicht scheuernde Reiniger' },
        { label: 'Transport', value: 'Kantenschutzpaletten & Fächerkartons' },
      ],
      usageTips: [
        'Porzellantassen 10 Minuten auf der Tassenablage vorwärmen.',
        'Tischgleiter nach dem Aufstellen exakt ausrichten.',
        'Massivholz vierteljährlich mit lebensmittelechtem Öl pflegen.',
        'Pappbecher trocken fern von Dampflanzen lagern.',
      ],
      faqs: ({ name, moqLabel }) => [
        {
          question: `Hält ${name} gewerblichen Spülmaschinen stand?`,
          answer: `Ja, ausgelegt für über 2.000 Spülgänge.`,
        },
        {
          question: `Als Café-Eröffnungspaket kombinierbar?`,
          answer: `Ja, B2B-Sets starten ab ${moqLabel}.`,
        },
        {
          question: `Bruchschutz beim Versand?`,
          answer: `Gefächerte Kartonagen und gesicherte Paletten.`,
        },
      ],
    },
    spares: {
      overviewSuffix:
        'Wartungs- und Überholungskits in Erstausrüster-Toleranz für vollen Pumpendruck, dichte Brühgruppen und exakten Mahlscheibensitz.',
      technicalRows: [
        { label: 'Werkstoffe', value: 'NSF-Silikon, bleifreies Messing & TiN-Stahl' },
        { label: 'Wechselintervall', value: 'Dichtungen & Duschsiebe alle 6–12 Monate' },
        { label: 'Versandzeit', value: '24h Technik-Expressversand' },
      ],
      usageTips: [
        'Verhärtete Altdichtungen leicht anfeuchten/anwärmen, um Chrom nicht zu zerkratzen.',
        'Neuen Silikonring hauchdünn mit Lebensmittelfett benetzen.',
        'Nach Pumpentausch Brühdruck am Siebträgermanometer auf 9,0 bar prüfen.',
        'Gewinde vor Überkreuz-Montage der Mahlscheiben sorgfältig ausbürsten.',
      ],
      faqs: ({ name, brand, moqLabel }) => [
        {
          question: `Passt ${name} zu meiner Maschine?`,
          answer: `Entspricht den ${brand}- und E61-Normmaßen (8,5 mm / 64 mm Scheiben).`,
        },
        {
          question: `Wie oft Brühgruppendichtungen wechseln?`,
          answer: `In stark frequentierten Cafés alle 6 Monate.`,
        },
        {
          question: `Technikerrabatte?`,
          answer: `Ab ${moqLabel} mit vorrangigem Versand.`,
        },
      ],
    },
  },
};

export function getProductDetailsEnrichment(
  product: Product,
  locale: Locale
): ProductDetailsEnrichment {
  const localized = translateProduct(product, locale);
  const key = resolveCategoryKey(product.category);
  const template = KNOWLEDGE_BY_LOCALE[locale]?.[key] ?? KNOWLEDGE_BY_LOCALE.en[key];
  const moqCount = product.wholesaleMinQty ?? 10;
  const moqLabel = `${moqCount} ${locale === 'ar' ? 'وحدة' : locale === 'fr' ? 'unités' : locale === 'es' ? 'unidades' : locale === 'de' ? 'Einheiten' : 'units'}`;

  const extendedDescription = `${localized.description} ${template.overviewSuffix}`;
  const customTips = product.usageTips && product.usageTips.length > 0 ? product.usageTips : template.usageTips;
  const customFaqs =
    product.faqs && product.faqs.length > 0
      ? product.faqs
      : template.faqs({
          name: localized.name,
          brand: product.brand,
          origin: localized.originCountry,
          moqLabel,
        });

  return {
    extendedDescription,
    extraSpecs: template.technicalRows,
    usageTips: customTips,
    faqs: customFaqs,
  };
}

export function buildProductFaqJsonLd(
  product: Product,
  locale: Locale
): Record<string, unknown> {
  const enrichment = getProductDetailsEnrichment(product, locale);
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: enrichment.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
