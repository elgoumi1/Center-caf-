import { CoreLocale } from '../types/marketplace';

type LocalizedRecord = Record<Exclude<CoreLocale, 'en'>, string>;

export const COFFEE_CATEGORY_TRANSLATIONS: Record<
  string,
  Record<Exclude<CoreLocale, 'en'>, { name: string; description: string }>
> = {
  'Coffee Beans': {
    ar: {
      name: 'حبوب القهوة',
      description: 'حبوب أرابيكا وروبوستا وليبيريكا وإكسلسا الخضراء والمحمصة ومحاصيل المنشأ الواحد الدقيقة.',
    },
    fr: {
      name: 'Grains de Café',
      description: 'Grains verts et torréfiés Arabica, Robusta, Liberica, Excelsa et microlots d’origine unique.',
    },
    es: {
      name: 'Granos de Café',
      description: 'Granos verdes y tostados Arábica, Robusta, Liberica, Excelsa y microlotes de origen único.',
    },
    de: {
      name: 'Kaffeebohnen',
      description: 'Grüne und geröstete Arabica-, Robusta-, Liberica-, Excelsa-Bohnen und Single-Origin-Mikrolots.',
    },
  },
  'Ground Coffee': {
    ar: {
      name: 'القهوة المطحونة',
      description: 'طحن دقيق للإسبريسو والقهوة التركية والقهوة العربية بالهيل والفلتر والفرنش برس والإيطالية.',
    },
    fr: {
      name: 'Café Moulu',
      description: 'Moutures de précision pour expresso, café turc, café arabe à la cardamome, filtre, piston et moka italien.',
    },
    es: {
      name: 'Café Molido',
      description: 'Molienda de precisión para espresso, café turco, café árabe, filtro, prensa francesa y estilo italiano.',
    },
    de: {
      name: 'Gemahlener Kaffee',
      description: 'Präzisionsmahlung für Espresso, türkischen und arabischen Kaffee, Filter, French Press und Moka.',
    },
  },
  'Coffee Capsules & Pods': {
    ar: {
      name: 'كبسولات وبودات القهوة',
      description: 'كبسولات ألمنيوم وقابلة للتحلل وإعادة التعبئة متوافقة مع نسبريسو ودولتشي غوستو ولافاتزا وإيلي وكوريغ وESE.',
    },
    fr: {
      name: 'Capsules et Dosettes de Café',
      description: 'Capsules en aluminium, compostables et rechargeables pour Nespresso, Dolce Gusto, Lavazza, Illy, Keurig et ESE.',
    },
    es: {
      name: 'Cápsulas y Monodosis de Café',
      description: 'Cápsulas de aluminio, compostables y recargables para Nespresso, Dolce Gusto, Lavazza, Illy, Keurig y ESE.',
    },
    de: {
      name: 'Kaffeekapseln & Pads',
      description: 'Aluminium-, kompostierbare und wiederbefüllbare Kapseln für Nespresso, Dolce Gusto, Lavazza, Illy, Keurig und ESE.',
    },
  },
  'Instant Coffee': {
    ar: {
      name: 'القهوة سريعة الذوبان',
      description: 'بلورات القهوة المجففة بالتجميد، والقهوة الذائبة بالتجفيف الرذاذي، وأكياس 3 في 1، والبرطمانات الفاخرة.',
    },
    fr: {
      name: 'Café Instantané',
      description: 'Cristaux lyophilisés, mélanges solubles atomisés, sachets 3-en-1 et bocaux premium micromoulus.',
    },
    es: {
      name: 'Café Instantáneo',
      description: 'Cristales liofilizados, mezclas solubles por atomización, sobres 3 en 1 y frascos premium micromolidos.',
    },
    de: {
      name: 'Löslicher Kaffee',
      description: 'Gefriergetrocknete Kristalle, sprühgetrocknete lösliche Mischungen, 3-in-1-Beutel und Premium-Gläser.',
    },
  },
  'Coffee Machines': {
    ar: {
      name: 'آلات تحضير القهوة',
      description: 'آلات الإسبريسو المنزلية والتجارية والأوتوماتيكية واليدوية ومن الحبة إلى الكوب وآلات الكبسولات والقهوة التركية.',
    },
    fr: {
      name: 'Machines à Café',
      description: 'Machines expresso domestiques, commerciales, automatiques, manuelles, broyeurs intégrés, à capsules et turques.',
    },
    es: {
      name: 'Máquinas de Café',
      description: 'Máquinas espresso domésticas, comerciales, automáticas, manuales, súper automáticas, de cápsulas y turcas.',
    },
    de: {
      name: 'Kaffeemaschinen',
      description: 'Heim-, Gewerbe-, Vollautomaten, Siebträger, Kapsel-, Filter-, Türkische- und Cold-Brew-Kaffeemaschinen.',
    },
  },
  'Coffee Grinders': {
    ar: {
      name: 'مطاحن القهوة',
      description: 'مطاحن التروس المسطحة والمخروطية، المطاحن اليدوية، مطاحن الإسبريسو أحادية الجرعة، والمطاحن التجارية.',
    },
    fr: {
      name: 'Moulins à Café',
      description: 'Moulins à meules plates et coniques, moulins manuels, broyeurs expresso mono-dose et moulins professionnels.',
    },
    es: {
      name: 'Molinillos de Café',
      description: 'Molinillos de muelas planas y cónicas, molinos manuales, dosificación única para espresso y molinos comerciales.',
    },
    de: {
      name: 'Kaffeemühlen',
      description: 'Scheiben- und Kegelmahlwerke, Handmühlen, Single-Dose-Espressomühlen und Gewerbemühlen.',
    },
  },
  'Coffee Accessories': {
    ar: {
      name: 'إكسسوارات القهوة',
      description: 'حاملات الفلاتر، المكابس المعايرة، أدوات التوزيع، الموازين، أباريق التبخير، وأدوات التنظيف للباريستا.',
    },
    fr: {
      name: 'Accessoires de Café',
      description: 'Porte-filtres, tasseurs calibrés, répartiteurs, balances de précision, pichets à lait, carafes et kits d’entretien.',
    },
    es: {
      name: 'Accesorios de Café',
      description: 'Portafiltros, prensadores calibrados, distribuidores, básculas de precisión, jarras de leche y kits de limpieza.',
    },
    de: {
      name: 'Kaffeezubehör',
      description: 'Siebträger, kalibrierte Tamper, Leveler, Präzisionswaagen, Milchkännchen, Server und Reinigungswerkzeuge.',
    },
  },
  'Coffee Ingredients & Derivatives': {
    ar: {
      name: 'مكونات ومشتقات القهوة',
      description: 'خلاصات القهوة، مركزات الكولد برو، الشراب المنكّه، المبيضات، بدائل الحليب، شوكولاتة القهوة، والمشروبات الجاهزة.',
    },
    fr: {
      name: 'Ingrédients & Dérivés du Café',
      description: 'Extraits, concentrés cold brew, sirops barista, crèmes, laits végétaux, chocolats au café et boissons prêtes à boire.',
    },
    es: {
      name: 'Ingredientes y Derivados del Café',
      description: 'Extractos, concentrados cold brew, siropes barista, cremas, leches vegetales, chocolates de café y bebidas RTD.',
    },
    de: {
      name: 'Kaffeezutaten & Derivate',
      description: 'Kaffeeextrakte, Cold-Brew-Konzentrate, Sirupe, Milchersatz, Kaffeeschokolade, Desserts und RTD-Getränke.',
    },
  },
  'Professional Equipment': {
    ar: {
      name: 'المعدات المهنية',
      description: 'أنظمة الفرز والتدريج التجارية، ترشيح المياه، معدات مختبرات التذوق، وآلات البيع الآلي للمقاهي والمحامص.',
    },
    fr: {
      name: 'Équipement Professionnel',
      description: 'Tri optique, calibrage, filtration d’eau, matériel de laboratoire cupping et distributeurs automatiques.',
    },
    es: {
      name: 'Equipamiento Profesional',
      description: 'Clasificación comercial, calibración, filtración de agua, laboratorio de cata y máquinas expendedoras.',
    },
    de: {
      name: 'Professionelle Ausrüstung',
      description: 'Optische Sortierung, Wasseraufbereitung, Cupping-Laborausstattung und gewerbliche Kaffeeautomaten.',
    },
  },
  'Coffee Roasting & Production': {
    ar: {
      name: 'التحميص والإنتاج الصناعي',
      description: 'محامص الأسطوانة الصناعية، معالجة البن الأخضر، صواني التبريد، أكياس الصمام، وأدوات مراقبة الجودة.',
    },
    fr: {
      name: 'Torréfaction & Production',
      description: 'Torréfacteurs à tambour, traitement du café vert, bacs de refroidissement, sachets à valve et contrôle qualité.',
    },
    es: {
      name: 'Tostado y Producción de Café',
      description: 'Tostadores de tambor, procesamiento de grano verde, bandejas de enfriamiento, empaque con válvula y control QC.',
    },
    de: {
      name: 'Kaffeeröstung & Produktion',
      description: 'Trommelröster, Rohkaffeeverarbeitung, Kühlsiebe, Ventilbeutel und Qualitätskontrollsysteme.',
    },
  },
  'Furniture & Café Supplies': {
    ar: {
      name: 'أثاث ولوازم المقاهي',
      description: 'كاونترات الباريستا، طاولات وكراسي المقاهي، أرفف العرض، أكواب السفري، ومستلزمات الضيافة اليومية.',
    },
    fr: {
      name: 'Mobilier & Fournitures de Café',
      description: 'Comptoirs barista, tables et chaises de bistrot, présentoirs, gobelets à emporter et consommables HoReCa.',
    },
    es: {
      name: 'Mobiliario y Suministros de Cafetería',
      description: 'Barras de barista, mesas y sillas de cafetería, estanterías, vasos para llevar y suministros desechables.',
    },
    de: {
      name: 'Café-Möbel & Ausstattung',
      description: 'Barista-Theken, Bistro-Tische und Stühle, Verkaufsregale, To-Go-Becher und Einweg-Serviceartikel.',
    },
  },
  'Spare Parts & Maintenance': {
    ar: {
      name: 'قطع الغيار والصيانة',
      description: 'المضخات الدورانية، عناصر التسخين، جوانات المجموعة، التروس البديلة، الأختام، وحقائب الصيانة الوقائية.',
    },
    fr: {
      name: 'Pièces Détachées & Maintenance',
      description: 'Pompes rotatives, résistances chauffantes, joints de groupe, meules, filtres et kits de révision préventive.',
    },
    es: {
      name: 'Repuestos y Mantenimiento',
      description: 'Bombas rotativas, resistencias térmicas, juntas de grupo, muelas, sellos y kits de mantenimiento preventivo.',
    },
    de: {
      name: 'Ersatzteile & Wartung',
      description: 'Rotationspumpen, Heizelemente, Brühgruppendichtungen, Mahlscheiben, Filter und Wartungskits.',
    },
  },
};

export const COFFEE_SUBCATEGORY_TRANSLATIONS: Record<string, LocalizedRecord> = {
  Arabica: { ar: 'أرابيكا', fr: 'Arabica', es: 'Arábica', de: 'Arabica' },
  Robusta: { ar: 'روبوستا', fr: 'Robusta', es: 'Robusta', de: 'Robusta' },
  Liberica: { ar: 'ليبيريكا', fr: 'Liberica', es: 'Liberica', de: 'Liberica' },
  Excelsa: { ar: 'إكسلسا', fr: 'Excelsa', es: 'Excelsa', de: 'Excelsa' },
  'Specialty Coffee': { ar: 'قهوة مختصة', fr: 'Café de Spécialité', es: 'Café de Especialidad', de: 'Spezialitätenkaffee' },
  'Organic Coffee': { ar: 'قهوة عضوية', fr: 'Café Biologique', es: 'Café Orgánico', de: 'Bio-Kaffee' },
  'Single-Origin Coffee': { ar: 'قهوة أحادية المنشأ', fr: 'Café d’Origine Unique', es: 'Café de Origen Único', de: 'Single-Origin-Kaffee' },
  'Blended Coffee': { ar: 'خلطات القهوة', fr: 'Café Assemblé', es: 'Café en Mezcla', de: 'Kaffeemischungen' },
  'Green Coffee Beans': { ar: 'حبوب البن الخضراء', fr: 'Grains de Café Vert', es: 'Granos de Café Verde', de: 'Grüne Kaffeebohnen' },
  'Roasted Coffee Beans': { ar: 'حبوب القهوة المحمصة', fr: 'Grains de Café Torréfiés', es: 'Granos de Café Tostado', de: 'Geröstete Kaffeebohnen' },
  'Decaffeinated Coffee': { ar: 'قهوة منزوعة الكافيين', fr: 'Café Décaféiné', es: 'Café Descafeinado', de: 'Entkoffeinierter Kaffee' },
  'Flavored Coffee': { ar: 'قهوة منكّهة', fr: 'Café Aromatisé', es: 'Café Saborizado', de: 'Aromatisierter Kaffee' },
  'Espresso Ground Coffee': { ar: 'قهوة إسبريسو مطحونة', fr: 'Café Moulu Expresso', es: 'Café Molido Espresso', de: 'Gemahlener Espressokaffee' },
  'Turkish Coffee': { ar: 'القهوة التركية', fr: 'Café Turc', es: 'Café Turco', de: 'Türkischer Kaffee' },
  'Filter Coffee': { ar: 'قهوة الفلتر', fr: 'Café Filtre', es: 'Café de Filtro', de: 'Filterkaffee' },
  'French Press Coffee': { ar: 'قهوة الفرنش برس', fr: 'Café Cafetière à Piston', es: 'Café de Prensa Francesa', de: 'French-Press-Kaffee' },
  'Italian Coffee': { ar: 'القهوة الإيطالية', fr: 'Café Italien', es: 'Café Italiano', de: 'Italienischer Kaffee' },
  'Arabic Coffee': { ar: 'القهوة العربية', fr: 'Café Arabe', es: 'Café Árabe', de: 'Arabischer Kaffee' },
  'Instant Ground Coffee': { ar: 'قهوة مطحونة سريعة التحضير', fr: 'Café Moulu Instantané', es: 'Café Molido Instantáneo', de: 'Löslicher gemahlener Kaffee' },
  'Specialty Ground Coffee': { ar: 'قهوة مختصة مطحونة', fr: 'Café de Spécialité Moulu', es: 'Café de Especialidad Molido', de: 'Gemahlener Spezialitätenkaffee' },
  'Nespresso Compatible Capsules': { ar: 'كبسولات متوافقة مع نسبريسو', fr: 'Capsules Compatibles Nespresso', es: 'Cápsulas Compatibles Nespresso', de: 'Nespresso-kompatible Kapseln' },
  'Dolce Gusto Capsules': { ar: 'كبسولات دولتشي غوستو', fr: 'Capsules Dolce Gusto', es: 'Cápsulas Dolce Gusto', de: 'Dolce-Gusto-Kapseln' },
  'Lavazza Capsules': { ar: 'كبسولات لافاتزا', fr: 'Capsules Lavazza', es: 'Cápsulas Lavazza', de: 'Lavazza-Kapseln' },
  'Illy Capsules': { ar: 'كبسولات إيلي', fr: 'Capsules Illy', es: 'Cápsulas Illy', de: 'Illy-Kapseln' },
  'Keurig Pods': { ar: 'بودات كوريغ K-Cup', fr: 'Dosettes Keurig', es: 'Cápsulas Keurig K-Cup', de: 'Keurig K-Cup Pods' },
  'ESE Coffee Pods': { ar: 'بودات قهوة ESE', fr: 'Dosettes ESE', es: 'Monodosis ESE', de: 'ESE-Kaffeepads' },
  'Refillable Capsules': { ar: 'كبسولات قابلة لإعادة التعبئة', fr: 'Capsules Rechargeables', es: 'Cápsulas Recargables', de: 'Wiederbefüllbare Kapseln' },
  'Instant Coffee': { ar: 'قهوة سريعة الذوبان', fr: 'Café Instantané', es: 'Café Instantáneo', de: 'Löslicher Kaffee' },
  'Freeze-Dried Coffee': { ar: 'قهوة مجففة بالتجميد', fr: 'Café Lyophilisé', es: 'Café Liofilizado', de: 'Gefriergetrockneter Kaffee' },
  'Spray-Dried Coffee': { ar: 'قهوة مجففة بالرذاذ', fr: 'Café Atomisé', es: 'Café Secado por Aspersión', de: 'Sprühgetrockneter Kaffee' },
  '3-in-1 Coffee': { ar: 'قهوة 3 في 1', fr: 'Café 3-en-1', es: 'Café 3 en 1', de: '3-in-1-Kaffee' },
  'Premium Instant Coffee': { ar: 'قهوة فورية فاخرة', fr: 'Café Instantané Premium', es: 'Café Instantáneo Premium', de: 'Premium-Instantkaffee' },
  'Automatic Espresso Machines': { ar: 'آلات إسبريسو أوتوماتيكية', fr: 'Machines Expresso Automatiques', es: 'Máquinas Espresso Automáticas', de: 'Kaffeevollautomaten' },
  'Manual Espresso Machines': { ar: 'آلات إسبريسو يدوية', fr: 'Machines Expresso Manuelles', es: 'Máquinas Espresso Manuales', de: 'Siebträgermaschinen' },
  'Commercial Espresso Machines': { ar: 'آلات إسبريسو تجارية', fr: 'Machines Expresso Commerciales', es: 'Máquinas Espresso Comerciales', de: 'Gewerbliche Espressomaschinen' },
  'Bean-to-Cup Machines': { ar: 'آلات من الحبة إلى الكوب', fr: 'Machines Grain à Tasse', es: 'Máquinas Superautomáticas', de: 'Bean-to-Cup-Maschinen' },
  'Capsule Coffee Machines': { ar: 'آلات قهوة بالكبسولات', fr: 'Machines à Capsules', es: 'Máquinas de Cápsulas', de: 'Kapselmaschinen' },
  'Drip Coffee Makers': { ar: 'صانعات القهوة بالتنقيط', fr: 'Cafetières à Filtre Automatique', es: 'Cafeteras de Goteo', de: 'Filterkaffeemaschinen' },
  'Turkish Coffee Machines': { ar: 'آلات القهوة التركية', fr: 'Machines à Café Turc', es: 'Máquinas de Café Turco', de: 'Türkische Kaffeemaschinen' },
  'Filter Coffee Machines': { ar: 'آلات قهوة الفلتر', fr: 'Machines Café Filtre', es: 'Máquinas de Café de Filtro', de: 'Brühkaffeemaschinen' },
  'Cold Brew Machines': { ar: 'آلات تحضير الكولد برو', fr: 'Machines Cold Brew', es: 'Máquinas Cold Brew', de: 'Cold-Brew-Maschinen' },
  'Portable Coffee Machines': { ar: 'آلات قهوة محمولة', fr: 'Machines à Café Portables', es: 'Cafeteras Portátiles', de: 'Tragbare Kaffeemaschinen' },
  'Industrial Coffee Machines': { ar: 'آلات قهوة صناعية', fr: 'Machines à Café Industrielles', es: 'Máquinas de Café Industriales', de: 'Industrielle Kaffeemaschinen' },
  'Manual Grinders': { ar: 'مطاحن يدوية', fr: 'Moulins Manuels', es: 'Molinillos Manuales', de: 'Handmühlen' },
  'Electric Grinders': { ar: 'مطاحن كهربائية', fr: 'Moulins Électriques', es: 'Molinillos Eléctricos', de: 'Elektrische Mühlen' },
  'Espresso Grinders': { ar: 'مطاحن إسبريسو', fr: 'Moulins Expresso', es: 'Molinillos de Espresso', de: 'Espressomühlen' },
  'Commercial Grinders': { ar: 'مطاحن تجارية', fr: 'Moulins Commerciaux', es: 'Molinillos Comerciales', de: 'Gewerbemühlen' },
  'Industrial Grinders': { ar: 'مطاحن صناعية', fr: 'Broyeurs Industriels', es: 'Molinos Industriales', de: 'Industriemühlen' },
  'Burr Grinders': { ar: 'مطاحن التروس', fr: 'Moulins à Meules', es: 'Molinillos de Muelas', de: 'Mahlwerkmühlen' },
  'Blade Grinders': { ar: 'مطاحن الشفرات', fr: 'Moulins à Lames', es: 'Molinillos de Cuchillas', de: 'Schlagmessermühlen' },
  Portafilters: { ar: 'حاملات الفلاتر', fr: 'Porte-Filtres', es: 'Portafiltros', de: 'Siebträger' },
  'Coffee Tampers': { ar: 'مكابس القهوة', fr: 'Tasseurs à Café', es: 'Prensadores de Café', de: 'Kaffee-Tamper' },
  'Distribution Tools': { ar: 'أدوات التوزيع', fr: 'Outils de Distribution', es: 'Distribuidores de Café', de: 'Distribution-Tools' },
  'Milk Pitchers': { ar: 'أباريق تبخير الحليب', fr: 'Pichets à Lait', es: 'Jarras de Leche', de: 'Milchkännchen' },
  'Knock Boxes': { ar: 'صناديق تفريغ القهوة', fr: 'Tiroirs à Marc', es: 'Cajones de Posos', de: 'Abklopfbehälter' },
  'Coffee Scales': { ar: 'موازين القهوة', fr: 'Balances à Café', es: 'Básculas de Café', de: 'Kaffeewaagen' },
  'Coffee Filters': { ar: 'فلاتر القهوة', fr: 'Filtres à Café', es: 'Filtros de Café', de: 'Kaffeefilter' },
  'Coffee Brewers': { ar: 'أدوات التقطير والتخمير', fr: 'Cafetières & Méthodes Douces', es: 'Cafeteras de Preparación', de: 'Kaffeebereiter' },
  'Coffee Servers': { ar: 'أباريق تقديم القهوة', fr: 'Carafes de Service', es: 'Jarras de Servicio', de: 'Kaffeeserver' },
  Thermometers: { ar: 'موازين الحرارة', fr: 'Thermomètres', es: 'Termómetros', de: 'Thermometer' },
  'Coffee Storage Containers': { ar: 'عبوات حفظ القهوة', fr: 'Boîtes de Conservation', es: 'Recipientes Herméticos', de: 'Kaffeedosen' },
  'Cleaning Tools': { ar: 'أدوات التنظيف', fr: 'Outils de Nettoyage', es: 'Herramientas de Limpieza', de: 'Reinigungswerkzeuge' },
  'Barista Accessories': { ar: 'إكسسوارات الباريستا', fr: 'Accessoires Barista', es: 'Accesorios de Barista', de: 'Barista-Zubehör' },
  'Coffee Extract': { ar: 'خلاصة القهوة', fr: 'Extrait de Café', es: 'Extracto de Café', de: 'Kaffeeextrakt' },
  'Coffee Concentrate': { ar: 'مركز القهوة', fr: 'Concentré de Café', es: 'Concentrado de Café', de: 'Kaffeekonzentrat' },
  'Coffee Syrups': { ar: 'شراب القهوة المنكّه', fr: 'Sirops pour Café', es: 'Siropes para Café', de: 'Kaffeesirupe' },
  'Coffee Flavorings': { ar: 'منكّهات القهوة', fr: 'Arômes pour Café', es: 'Saborizantes de Café', de: 'Kaffeearomen' },
  'Coffee Creamers': { ar: 'مبيضات القهوة', fr: 'Crèmes à Café', es: 'Cremas para Café', de: 'Kaffeeweißer' },
  'Coffee Milk Alternatives': { ar: 'بدائل الحليب للباريستا', fr: 'Boissons Végétales Barista', es: 'Leches Vegetales Barista', de: 'Pflanzliche Barista-Milch' },
  'Matcha & Specialty Tea': { ar: 'الماتشا والشاي المختص', fr: 'Matcha & Thés de Spécialité', es: 'Matcha y Té de Especialidad', de: 'Matcha & Spezialitätentee' },
  'Non-Alcoholic Coffee Mocktails': { ar: 'موكتيلات القهوة الخالية من الكحول', fr: 'Mocktails Café Sans Alcool', es: 'Mocktails de Café Sin Alcohol', de: 'Alkoholfreie Kaffee-Mocktails' },
  'Coffee Chocolate': { ar: 'شوكولاتة وكاكاو القهوة', fr: 'Chocolat & Cacao Café', es: 'Chocolate de Café', de: 'Kaffeeschokolade' },
  'Coffee Candy': { ar: 'حلوى القهوة', fr: 'Confiseries au Café', es: 'Caramelos de Café', de: 'Kaffeebonbons' },
  'Coffee Desserts': { ar: 'حلويات القهوة', fr: 'Desserts au Café', es: 'Postres de Café', de: 'Kaffeedesserts' },
  'Coffee Ice Cream': { ar: 'مثلجات القهوة', fr: 'Glaces au Café', es: 'Helados de Café', de: 'Kaffeeeis' },
  'Coffee-Based Beverages': { ar: 'مشروبات قائمة على القهوة', fr: 'Boissons à Base de Café', es: 'Bebidas a Base de Café', de: 'Getränke auf Kaffeebasis' },
  'Ready-to-Drink Coffee': { ar: 'قهوة جاهزة للشرب (RTD)', fr: 'Café Prêt à Boire (RTD)', es: 'Café Listo para Beber (RTD)', de: 'Trinkfertiger Kaffee (RTD)' },
  'Commercial Coffee Equipment': { ar: 'معدات القهوة التجارية', fr: 'Équipement Café Commercial', es: 'Equipos Comerciales de Café', de: 'Gewerbliche Kaffeeausrüstung' },
  'Industrial Roasters': { ar: 'محامص صناعية', fr: 'Torréfacteurs Industriels', es: 'Tostadores Industriales', de: 'Industrieröster' },
  'Coffee Packaging Machines': { ar: 'آلات تعبئة وتغليف القهوة', fr: 'Machines d’Emballage Café', es: 'Envasadoras de Café', de: 'Kaffeeverpackungsmaschinen' },
  'Coffee Sorting Machines': { ar: 'آلات فرز القهوة', fr: 'Trieuses Optiques à Café', es: 'Clasificadoras de Café', de: 'Kaffeesortiermaschinen' },
  'Coffee Processing Machines': { ar: 'آلات معالجة البن', fr: 'Machines de Traitement du Café', es: 'Procesadoras de Café', de: 'Kaffeeverarbeitungsmaschinen' },
  'Coffee Drying Machines': { ar: 'آلات تجفيف البن', fr: 'Séchoirs à Café', es: 'Secadoras de Café', de: 'Kaffeetrocknungsmaschinen' },
  'Coffee Grading Equipment': { ar: 'معدات فرز وتدريج البن', fr: 'Équipement de Calibrage', es: 'Equipos de Graduación', de: 'Kaffee-Sortiergeräte' },
  'Coffee Laboratory Equipment': { ar: 'معدات مختبر القهوة', fr: 'Équipement de Laboratoire Café', es: 'Equipos de Laboratorio', de: 'Kaffeelaborgeräte' },
  'Coffee Vending Machines': { ar: 'آلات البيع الذاتي للقهوة', fr: 'Distributeurs Automatiques', es: 'Máquinas Expendedoras', de: 'Kaffee-Verkaufsautomaten' },
  'Water Filtration Systems': { ar: 'أنظمة تنقية المياه', fr: 'Systèmes de Filtration d’Eau', es: 'Sistemas de Filtración de Agua', de: 'Wasserfiltrationssysteme' },
  'Coffee Roasting Machines': { ar: 'آلات تحميص القهوة', fr: 'Machines de Torréfaction', es: 'Máquinas Tostadoras', de: 'Kaffeeröstmaschinen' },
  'Green Coffee Processing': { ar: 'معالجة البن الأخضر', fr: 'Traitement du Café Vert', es: 'Procesamiento de Café Verde', de: 'Rohkaffeeverarbeitung' },
  'Roasting Accessories': { ar: 'ملحقات التحميص', fr: 'Accessoires de Torréfaction', es: 'Accesorios de Tostado', de: 'Röstzubehör' },
  'Cooling Trays': { ar: 'صواني التبريد', fr: 'Bacs de Refroidissement', es: 'Bandejas de Enfriamiento', de: 'Kühlsiebe' },
  'Coffee Packaging': { ar: 'تعبئة وتغليف القهوة', fr: 'Emballage du Café', es: 'Empaque de Café', de: 'Kaffeeverpackung' },
  'Packaging Materials': { ar: 'مواد التغليف', fr: 'Matériaux d’Emballage', es: 'Materiales de Empaque', de: 'Verpackungsmaterialien' },
  'Coffee Storage Solutions': { ar: 'حلول تخزين البن', fr: 'Solutions de Stockage', es: 'Soluciones de Almacenamiento', de: 'Lagerlösungen für Kaffee' },
  'Quality Control Equipment': { ar: 'معدات ضبط الجودة', fr: 'Contrôle Qualité', es: 'Control de Calidad', de: 'Qualitätskontrollgeräte' },
  'Coffee Shop Furniture': { ar: 'أثاث المقاهي', fr: 'Mobilier de Café', es: 'Mobiliario para Cafeterías', de: 'Café-Möbel' },
  'Café Tables and Chairs': { ar: 'طاولات وكراسي المقاهي', fr: 'Tables et Chaises de Café', es: 'Mesas y Sillas de Cafetería', de: 'Café-Tische und Stühle' },
  'Barista Counters': { ar: 'كاونترات الباريستا', fr: 'Comptoirs Barista', es: 'Barras de Barista', de: 'Barista-Theken' },
  'Coffee Display Shelves': { ar: 'أرفف عرض القهوة', fr: 'Étagères de Présentation', es: 'Estanterías de Exhibición', de: 'Präsentationsregale' },
  'Professional Café Equipment': { ar: 'مستلزمات المقاهي الاحترافية', fr: 'Équipement HoReCa Professionnel', es: 'Equipamiento HoReCa Profesional', de: 'Professionelle Café-Ausstattung' },
  'Takeaway Cups': { ar: 'أكواب السفري', fr: 'Gobelets à Emporter', es: 'Vasos para Llevar', de: 'To-Go-Becher' },
  'Disposable Accessories': { ar: 'مستلزمات التقديم للاستعمال الواحد', fr: 'Consommables Jetables', es: 'Accesorios Desechables', de: 'Einwegzubehör' },
  'Espresso Machine Parts': { ar: 'قطع غيار آلات الإسبريسو', fr: 'Pièces pour Machines Expresso', es: 'Repuestos para Máquinas Espresso', de: 'Espressomaschinen-Ersatzteile' },
  'Grinder Parts': { ar: 'قطع غيار المطاحن', fr: 'Pièces pour Moulins', es: 'Repuestos para Molinillos', de: 'Mühlen-Ersatzteile' },
  Pumps: { ar: 'المضخات', fr: 'Pompes', es: 'Bombas', de: 'Pumpen' },
  'Heating Elements': { ar: 'عناصر التسخين', fr: 'Résistances Chauffantes', es: 'Resistencias Térmicas', de: 'Heizelemente' },
  Filters: { ar: 'الفلاتر والمصافي', fr: 'Filtres', es: 'Filtros', de: 'Filter' },
  'Seals and Gaskets': { ar: 'الأختام والجوانات', fr: 'Joints et Garnitures', es: 'Sellos y Juntas', de: 'Dichtungen & Ringe' },
  'Replacement Components': { ar: 'مكونات الاستبدال', fr: 'Composants de Rechange', es: 'Componentes de Repuesto', de: 'Austauschkomponenten' },
  'Maintenance Kits': { ar: 'أطقم الصيانة', fr: 'Kits de Maintenance', es: 'Kits de Mantenimiento', de: 'Wartungskits' },
};

export const BEVERAGE_INDUSTRY_TRANSLATIONS: Record<
  string,
  Record<Exclude<CoreLocale, 'en'>, { name: string; subtitle: string }>
> = {
  coffee_industry: {
    ar: {
      name: 'صناعة القهوة',
      subtitle: 'شركات تصنيع وتحميص القهوة ومصدّرو البن الأخضر ومنتجو القهوة الفورية ومصنّعو المعدات.',
    },
    fr: {
      name: 'Industrie du Café',
      subtitle: 'Fabricants internationaux de café, torréfacteurs, exportateurs de grains, producteurs solubles et équipementiers.',
    },
    es: {
      name: 'Industria del Café',
      subtitle: 'Fabricantes internacionales de café, tostadores, exportadores de grano verde, solubles y maquinaria.',
    },
    de: {
      name: 'Kaffeeindustrie',
      subtitle: 'Internationale Kaffeefabrikanten, Röstereien, Rohkaffee-Exporteure, Instantproduzenten & Maschinenbauer.',
    },
  },
  non_alcoholic: {
    ar: {
      name: 'المشروبات غير الكحولية',
      subtitle: 'قادة صناعة المياه المعدنية والمشروبات الغازية ومشروبات الطاقة والعصائر والشاي والمشروبات الوظيفية ومنتجات الألبان.',
    },
    fr: {
      name: 'Boissons Non Alcoolisées',
      subtitle: 'Leaders mondiaux des eaux minérales, sodas, boissons énergisantes, jus, thés et boissons lactées.',
    },
    es: {
      name: 'Bebidas No Alcohólicas',
      subtitle: 'Líderes globales en agua mineral, refrescos, bebidas energéticas, zumos, té, bebidas funcionales y lácteas.',
    },
    de: {
      name: 'Alkoholfreie Getränke',
      subtitle: 'Weltmarktführer für Mineralwasser, Softdrinks, Energy Drinks, Säfte, Tee, Functional & Milchgetränke.',
    },
  },
  specialty_tea_cafe: {
    ar: {
      name: 'الشاي المختص والماتشا وإبداعات المقاهي',
      subtitle: 'منتجو الماتشا اليابانية وشراب الباريستا وموكتيلات القهوة غير الكحولية وحليب الشوفان والمشروبات النباتية.',
    },
    fr: {
      name: 'Thé de Spécialité, Matcha & Créations Barista',
      subtitle: 'Producteurs mondiaux de matcha cérémoniel, sirops gastronomiques, mocktails sans alcool, laits végétaux et infusions.',
    },
    es: {
      name: 'Té de Especialidad, Matcha y Creaciones de Cafetería',
      subtitle: 'Productores de matcha ceremonial, siropes gourmet, mocktails sin alcohol, leches vegetales e infusiones botánicas.',
    },
    de: {
      name: 'Spezialitätentee, Matcha & Café-Kreationen',
      subtitle: 'Hersteller von Zeremonie-Matcha, Gourmet-Sirupen, alkoholfreien Mocktails, Hafermilch und botanischen Aufgüssen.',
    },
  },
};

export const BEVERAGE_SUBCATEGORY_TRANSLATIONS: Record<string, LocalizedRecord> = {
  'Coffee manufacturers': { ar: 'مصنّعو القهوة', fr: 'Fabricants de café', es: 'Fabricantes de café', de: 'Kaffeehersteller' },
  'Coffee roasting companies': { ar: 'شركات تحميص القهوة', fr: 'Sociétés de torréfaction', es: 'Empresas tostadoras de café', de: 'Kaffeeröstereien' },
  'Coffee bean suppliers': { ar: 'مورّدو حبوب القهوة', fr: 'Fournisseurs de grains de café', es: 'Proveedores de granos de café', de: 'Kaffeebohnen-Lieferanten' },
  'Instant coffee producers': { ar: 'منتجو القهوة الفورية', fr: 'Producteurs de café soluble', es: 'Productores de café instantáneo', de: 'Instantkaffee-Produzenten' },
  'Coffee capsules manufacturers': { ar: 'مصنّعو كبسولات القهوة', fr: 'Fabricants de capsules de café', es: 'Fabricantes de cápsulas de café', de: 'Kaffeekapsel-Hersteller' },
  'Coffee equipment manufacturers': { ar: 'مصنّعو معدات القهوة', fr: 'Fabricants d’équipements café', es: 'Fabricantes de equipos de café', de: 'Kaffeemaschinen-Hersteller' },
  'Mineral water': { ar: 'المياه المعدنية', fr: 'Eau minérale', es: 'Agua mineral', de: 'Mineralwasser' },
  'Soft drinks': { ar: 'المشروبات الغازية', fr: 'Boissons gazeuses', es: 'Refrescos', de: 'Erfrischungsgetränke' },
  'Energy drinks': { ar: 'مشروبات الطاقة', fr: 'Boissons énergisantes', es: 'Bebidas energéticas', de: 'Energy Drinks' },
  Juices: { ar: 'العصائر', fr: 'Jus de fruits', es: 'Zumos', de: 'Fruchtsäfte' },
  Tea: { ar: 'الشاي', fr: 'Thé', es: 'Té', de: 'Tee' },
  'Functional beverages': { ar: 'المشروبات الوظيفية', fr: 'Boissons fonctionnelles', es: 'Bebidas funcionales', de: 'Functional Drinks' },
  'Dairy beverages': { ar: 'مشروبات الألبان', fr: 'Boissons lactées', es: 'Bebidas lácteas', de: 'Milchgetränke' },
  'Matcha & Japanese Tea': { ar: 'الماتشا والشاي الياباني', fr: 'Matcha & Thé Japonais', es: 'Matcha y Té Japonés', de: 'Matcha & Japanischer Tee' },
  'Syrups & Café Sauces': { ar: 'الشراب والصلصات للمقاهي', fr: 'Sirops & Sauces Café', es: 'Siropes y Salsas de Café', de: 'Sirupe & Café-Soßen' },
  'Non-Alcoholic Mocktails': { ar: 'موكتيلات غير كحولية', fr: 'Mocktails Sans Alcool', es: 'Mocktails Sin Alcohol', de: 'Alkoholfreie Mocktails' },
  'Specialty Loose Leaf Tea': { ar: 'الشاي المختص الفاخر', fr: 'Thés en Feuilles de Spécialité', es: 'Té de Hoja Suelta de Especialidad', de: 'Spezialitäten-Loser Tee' },
  'Barista Plant Milks': { ar: 'الحليب النباتي للباريستا', fr: 'Laits Végétaux Barista', es: 'Leches Vegetales Barista', de: 'Pflanzliche Barista-Milch' },
  'Cold Brew & Infusions': { ar: 'التحضير البارد والمنقوعات', fr: 'Infusions à Froid & Cold Brew', es: 'Cold Brew e Infusiones', de: 'Cold Brew & Aufgüsse' },
  'Yerba Mate & Botanicals': { ar: 'المتة والمشروبات النباتية', fr: 'Yerba Maté & Botaniques', es: 'Yerba Mate y Botánicos', de: 'Yerba Mate & Botanische Getränke' },
};

export const WORLD_REGION_TRANSLATIONS: Record<string, LocalizedRecord> = {
  Europe: { ar: 'أوروبا', fr: 'Europe', es: 'Europa', de: 'Europa' },
  'North America': { ar: 'أمريكا الشمالية', fr: 'Amérique du Nord', es: 'América del Norte', de: 'Nordamerika' },
  'South America': { ar: 'أمريكا الجنوبية', fr: 'Amérique du Sud', es: 'América del Sur', de: 'Südamerika' },
  Africa: { ar: 'أفريقيا', fr: 'Afrique', es: 'África', de: 'Afrika' },
  Asia: { ar: 'آسيا', fr: 'Asie', es: 'Asia', de: 'Asien' },
  'Middle East': { ar: 'الشرق الأوسط', fr: 'Moyen-Orient', es: 'Oriente Medio', de: 'Naher Osten' },
  Oceania: { ar: 'أوقيانوسيا', fr: 'Océanie', es: 'Oceanía', de: 'Ozeanien' },
  'East Africa': { ar: 'شرق أفريقيا', fr: 'Afrique de l’Est', es: 'África Oriental', de: 'Ostafrika' },
  'Southeast Asia': { ar: 'جنوب شرق آسيا', fr: 'Asie du Sud-Est', es: 'Sudeste Asiático', de: 'Südostasien' },
  'Central America': { ar: 'أمريكا الوسطى', fr: 'Amérique centrale', es: 'América Central', de: 'Mittelamerika' },
  'South Asia': { ar: 'جنوب آسيا', fr: 'Asie du Sud', es: 'Asia del Sur', de: 'Südasien' },
  'Arabian Peninsula': { ar: 'شبه الجزيرة العربية', fr: 'Péninsule Arabique', es: 'Península Arábiga', de: 'Arabische Halbinsel' },
};

export const COUNTRY_TRANSLATIONS: Record<string, LocalizedRecord> = {
  Belgium: { ar: 'بلجيكا', fr: 'Belgique', es: 'Bélgica', de: 'Belgien' },
  Netherlands: { ar: 'هولندا', fr: 'Pays-Bas', es: 'Países Bajos', de: 'Niederlande' },
  'United Kingdom': { ar: 'المملكة المتحدة', fr: 'Royaume-Uni', es: 'Reino Unido', de: 'Vereinigtes Königreich' },
  France: { ar: 'فرنسا', fr: 'France', es: 'Francia', de: 'Frankreich' },
  Denmark: { ar: 'الدنمارك', fr: 'Danemark', es: 'Dinamarca', de: 'Dänemark' },
  Japan: { ar: 'اليابان', fr: 'Japon', es: 'Japón', de: 'Japan' },
  'United States': { ar: 'الولايات المتحدة', fr: 'États-Unis', es: 'Estados Unidos', de: 'Vereinigte Staaten' },
  Bermuda: { ar: 'برمودا', fr: 'Bermudes', es: 'Bermudas', de: 'Bermuda' },
  Italy: { ar: 'إيطاليا', fr: 'Italie', es: 'Italia', de: 'Italien' },
  Australia: { ar: 'أستراليا', fr: 'Australie', es: 'Australia', de: 'Australien' },
  China: { ar: 'الصين', fr: 'Chine', es: 'China', de: 'China' },
  Switzerland: { ar: 'سويسرا', fr: 'Suisse', es: 'Suiza', de: 'Schweiz' },
  Germany: { ar: 'ألمانيا', fr: 'Allemagne', es: 'Alemania', de: 'Deutschland' },
  Brazil: { ar: 'البرازيل', fr: 'Brésil', es: 'Brasil', de: 'Brasilien' },
  Morocco: { ar: 'المغرب', fr: 'Maroc', es: 'Marruecos', de: 'Marokko' },
  Ethiopia: { ar: 'إثيوبيا', fr: 'Éthiopie', es: 'Etiopía', de: 'Äthiopien' },
  'Saudi Arabia': { ar: 'المملكة العربية السعودية', fr: 'Arabie saoudite', es: 'Arabia Saudita', de: 'Saudi-Arabien' },
  Austria: { ar: 'النمسا', fr: 'Autriche', es: 'Austria', de: 'Österreich' },
  Spain: { ar: 'إسبانيا', fr: 'Espagne', es: 'España', de: 'Spanien' },
  'United Arab Emirates': { ar: 'الإمارات العربية المتحدة', fr: 'Émirats arabes unis', es: 'Emiratos Árabes Unidos', de: 'Vereinigte Arabische Emirate' },
  Colombia: { ar: 'كولومبيا', fr: 'Colombie', es: 'Colombia', de: 'Kolumbien' },
  Vietnam: { ar: 'فيتنام', fr: 'Viêt Nam', es: 'Vietnam', de: 'Vietnam' },
  Indonesia: { ar: 'إندونيسيا', fr: 'Indonésie', es: 'Indonesia', de: 'Indonesien' },
  Honduras: { ar: 'هندوراس', fr: 'Honduras', es: 'Honduras', de: 'Honduras' },
  Guatemala: { ar: 'غواتيمالا', fr: 'Guatemala', es: 'Guatemala', de: 'Guatemala' },
  Peru: { ar: 'بيرو', fr: 'Pérou', es: 'Perú', de: 'Peru' },
  Mexico: { ar: 'المكسيك', fr: 'Mexique', es: 'México', de: 'Mexiko' },
  'Costa Rica': { ar: 'كوستاريكا', fr: 'Costa Rica', es: 'Costa Rica', de: 'Costa Rica' },
  Nicaragua: { ar: 'نيكاراغوا', fr: 'Nicaragua', es: 'Nicaragua', de: 'Nicaragua' },
  Kenya: { ar: 'كينيا', fr: 'Kenya', es: 'Kenia', de: 'Kenia' },
  Uganda: { ar: 'أوغندا', fr: 'Ouganda', es: 'Uganda', de: 'Uganda' },
  Tanzania: { ar: 'تنزانيا', fr: 'Tanzanie', es: 'Tanzania', de: 'Tansania' },
  Rwanda: { ar: 'رواندا', fr: 'Rwanda', es: 'Ruanda', de: 'Ruanda' },
  India: { ar: 'الهند', fr: 'Inde', es: 'India', de: 'Indien' },
  Yemen: { ar: 'اليمن', fr: 'Yémen', es: 'Yemen', de: 'Jemen' },
  Panama: { ar: 'بنما', fr: 'Panama', es: 'Panamá', de: 'Panama' },
  'El Salvador': { ar: 'السلفادور', fr: 'Salvador', es: 'El Salvador', de: 'El Salvador' },
  Ireland: { ar: 'أيرلندا', fr: 'Irlande', es: 'Irlanda', de: 'Irland' },
  Cuba: { ar: 'كوبا', fr: 'Cuba', es: 'Cuba', de: 'Kuba' },
  'Puerto Rico': { ar: 'بورتوريكو', fr: 'Porto Rico', es: 'Puerto Rico', de: 'Puerto Rico' },
  Sweden: { ar: 'السويد', fr: 'Suède', es: 'Suecia', de: 'Schweden' },
  Poland: { ar: 'بولندا', fr: 'Pologne', es: 'Polonia', de: 'Polen' },
};
