import { CoreLocale } from '../types/marketplace';

type Lang4 = Exclude<CoreLocale, 'en'>;

export interface LocalizedProductEntry {
  name: string;
  description: string;
  shippingSummary: string;
  specs?: { label: string; value: string }[];
}

export const PRODUCT_TRANSLATIONS: Record<string, Record<Lang4, LocalizedProductEntry>> = {
  'hc-ethiopia-yirgacheffe-250': {
    ar: {
      name: 'حبوب قهوة إثيوبيا يرجاتشيف الكاملة 250 جم',
      description:
        'حبوب أرابيكا أحادية المنشأ مغسولة من مدرجات غيديب ويرجاتشيف المرتفعة. نفحات الياسمين والبرغموت ونهاية عسلية نقية.',
      shippingSummary: 'شحن عالمي سريع عبر الجو (3-7 أيام عمل)',
      specs: [
        { label: 'الفصيلة', value: '100% أرابيكا (سلالة أصلية)' },
        { label: 'المعالجة', value: 'مغسولة، مجففة على أسرة مرتفعة' },
        { label: 'درجة التحميص', value: 'فاتح-متوسط (فلتر / متعدد)' },
        { label: 'الارتفاع', value: '1,950 - 2,150 متر فوق سطح البحر' },
        { label: 'إيحاءات التذوق', value: 'ياسمين، برغموت، خوخ أبيض' },
      ],
    },
    fr: {
      name: 'Café en Grains Éthiopie Yirgacheffe 250g',
      description:
        'Arabica d’origine unique lavé issu des terrasses de Gedeb et Yirgacheffe. Arômes floraux de jasmin, zeste de bergamote et finale miellée pure.',
      shippingSummary: 'Expédition internationale aérienne (3-7 jours ouvrés)',
      specs: [
        { label: 'Espèce', value: '100% Arabica (Variété Ancestrale)' },
        { label: 'Procédé', value: 'Lavé, lits africains surélevés' },
        { label: 'Torréfaction', value: 'Claire-Moyenne (Filtre / Omni)' },
        { label: 'Altitude', value: '1 950 - 2 150 m' },
        { label: 'Notes aromatiques', value: 'Jasmin, Bergamote, Pêche blanche' },
      ],
    },
    es: {
      name: 'Café en Grano Etiopía Yirgacheffe 250g',
      description:
        'Arábica de origen único lavado de las terrazas de Gedeb y Yirgacheffe. Aromas florales a jazmín, bergamota y final limpio a miel.',
      shippingSummary: 'Envío aéreo mundial (3-7 días hábiles)',
      specs: [
        { label: 'Especie', value: '100% Arábica (Heirloom)' },
        { label: 'Proceso', value: 'Lavado en camas elevadas' },
        { label: 'Tueste', value: 'Ligero-Medio (Filtro / Omni)' },
        { label: 'Altitud', value: '1.950 - 2.150 m s. n. m.' },
        { label: 'Notas de cata', value: 'Jazmín, Bergamota, Melocotón blanco' },
      ],
    },
    de: {
      name: 'Äthiopien Yirgacheffe Ganze Bohnen 250g',
      description:
        'Gewaschener Hochland-Arabica aus Gedeb und Yirgacheffe. Florale Jasmin-Aromen, Bergamotte und ein klares Honig-Finish.',
      shippingSummary: 'Weltweiter Luftexpress (3-7 Werktage)',
      specs: [
        { label: 'Art', value: '100% Arabica (Heirloom)' },
        { label: 'Aufbereitung', value: 'Gewaschen, Hochbeete' },
        { label: 'Röstgrad', value: 'Hell-Mittel (Filter / Omni)' },
        { label: 'Anbauhöhe', value: '1.950 - 2.150 m' },
        { label: 'Aromen', value: 'Jasmin, Bergamotte, Weißer Pfirsich' },
      ],
    },
  },
  'hc-illy-espresso-grani-250': {
    ar: {
      name: 'علبة حبوب قهوة إيلي كلاسيكو إسبريسو 250 جم',
      description:
        'عبوة معدنية مضغوطة بالنيتروجين سعة 250 جم من خلطة أرابيكا 100% بتحميص متوسط، بنكهة متوازنة من الكراميل وزهر البرتقال والشوكولاتة.',
      shippingSummary: 'شحن لأوروبا والشرق الأوسط وشمال أفريقيا والعالم خلال 48 ساعة',
      specs: [
        { label: 'الفصيلة', value: '100% أرابيكا' },
        { label: 'التغليف', value: 'علبة فولاذية مضغوطة قابلة لإعادة التدوير' },
        { label: 'درجة التحميص', value: 'تحميص متوسط' },
        { label: 'مزيج المنشأ', value: 'البرازيل، إثيوبيا، أمريكا الوسطى' },
      ],
    },
    fr: {
      name: 'illy Classico Espresso Boîte Grains 250g',
      description:
        'Boîte métallique pressurisée à l’azote de 250g d’assemblage 100% Arabica torréfaction moyenne. Notes équilibrées de caramel, fleur d’oranger et chocolat.',
      shippingSummary: 'Expédition UE, MENA & Monde sous 48h',
      specs: [
        { label: 'Espèce', value: '100% Arabica' },
        { label: 'Conditionnement', value: 'Boîte acier pressurisée recyclable' },
        { label: 'Torréfaction', value: 'Moyenne' },
        { label: 'Origines', value: 'Brésil, Éthiopie, Amérique centrale' },
      ],
    },
    es: {
      name: 'Lata illy Classico Espresso Grano Entero 250g',
      description:
        'Lata presurizada con nitrógeno de 250g con mezcla 100% Arábica de tueste medio. Notas equilibradas de caramelo, azahar y chocolate.',
      shippingSummary: 'Envío a UE, MENA y mundial en 48h',
      specs: [
        { label: 'Especie', value: '100% Arábica' },
        { label: 'Envase', value: 'Lata de acero presurizada reciclable' },
        { label: 'Tueste', value: 'Tueste Medio' },
        { label: 'Origen de mezcla', value: 'Brasil, Etiopía, Centroamérica' },
      ],
    },
    de: {
      name: 'illy Classico Espresso Ganze Bohne Dose 250g',
      description:
        'Stickstoff-versiegelte 250g-Dose aus 100% Arabica-Mischung mittlerer Röstung. Ausgewogenes Karamell-, Orangenblüten- und Schokoladenaroma.',
      shippingSummary: 'EU-, MENA- & weltweiter Paketversand in 48h',
      specs: [
        { label: 'Art', value: '100% Arabica' },
        { label: 'Verpackung', value: 'Recycelbare Druckluft-Stahldose' },
        { label: 'Röstgrad', value: 'Mittlere Röstung' },
        { label: 'Herkunftsmischung', value: 'Brasilien, Äthiopien, Mittelamerika' },
      ],
    },
  },
  'hc-lavazza-espresso-italiano-1kg': {
    ar: {
      name: 'مجموعة لافاتزا إسبريسو إيطاليانو كلاسيكو (500 جم / 1 كجم)',
      description:
        'مجموعة إسبريسو محمصة في تورينو متوفرة كحبوب كاملة ومطحون إسبريسو دقيق، بنكهة الفواكه المجففة وشوكولاتة الحليب وبحدة 5/10.',
      shippingSummary: 'مؤهل للشحن على منصات التوريد لقطاع الضيافة HoReCa',
      specs: [
        { label: 'الحدة', value: '5 / 10' },
        { label: 'الفصيلة', value: '100% أرابيكا' },
        { label: 'التوافق', value: 'إسبريسو، موكا بوت، أوتوماتيك' },
      ],
    },
    fr: {
      name: 'Gamme Lavazza Espresso Italiano Classico (500g / 1kg)',
      description:
        'Gamme emblématique torréfiée à Turin disponible en grains et moulu expresso. Profil aromatique de fruits secs et chocolat au lait, intensité 5/10.',
      shippingSummary: 'Éligible à l’expédition palettisée HoReCa',
      specs: [
        { label: 'Intensité', value: '5 / 10' },
        { label: 'Espèce', value: '100% Arabica' },
        { label: 'Compatibilité', value: 'Expresso, Moka, Automatique' },
      ],
    },
    es: {
      name: 'Gama Lavazza Espresso Italiano Classico (500g / 1kg)',
      description:
        'Icónica gama tostada en Turín en grano entero y molido fino para espresso. Notas aromáticas de frutos secos y chocolate con leche, intensidad 5/10.',
      shippingSummary: 'Apto para envío paletizado HoReCa',
      specs: [
        { label: 'Intensidad', value: '5 / 10' },
        { label: 'Especie', value: '100% Arábica' },
        { label: 'Compatibilidad', value: 'Espresso, Cafetera Italiana, Automática' },
      ],
    },
    de: {
      name: 'Lavazza Espresso Italiano Classico Sortiment (500g / 1kg)',
      description:
        'Traditionelle Turiner Espressoröstung als ganze Bohne und fein gemahlen. Aromaprofil von Trockenfrüchten und Vollmilchschokolade, Intensität 5/10.',
      shippingSummary: 'Geeignet für palettierten HoReCa-Versand',
      specs: [
        { label: 'Intensität', value: '5 / 10' },
        { label: 'Art', value: '100% Arabica' },
        { label: 'Eignung', value: 'Espresso, Bialetti, Vollautomat' },
      ],
    },
  },
  'hc-tchibo-barista-duo': {
    ar: {
      name: 'ثنائي تشيبو باريستا إسبريسو وكافيه كريما 1 كجم × 2',
      description:
        'حبوب ألمانية محمصة ببطء في الأسطوانة مع صمام حفظ الرائحة. مثالية لآلات القهوة الأوتوماتيكية ومشروبات الحليب التجارية.',
      shippingSummary: 'شحن دولي قياسي عبر البريد السريع',
      specs: [
        { label: 'طريقة التحميص', value: 'تحميص أسطواني تقليدي' },
        { label: 'المنشأ', value: 'هندوراس وأمريكا الجنوبية' },
        { label: 'موصى به لـ', value: 'من الحبة إلى الكوب والإسبريسو' },
      ],
    },
    fr: {
      name: 'Duo Tchibo Barista Espresso & Caffè Crema 1kg',
      description:
        'Grains allemands torréfiés lentement au tambour avec valve fraîcheur. Idéal pour machines automatiques à broyeur et boissons lactées.',
      shippingSummary: 'Livraison internationale standard',
      specs: [
        { label: 'Torréfaction', value: 'Tambour traditionnel lent' },
        { label: 'Origine', value: 'Honduras & Amérique du Sud' },
        { label: 'Recommandé pour', value: 'Machines automatiques & Expresso' },
      ],
    },
    es: {
      name: 'Dúo Tchibo Barista Espresso y Caffè Crema 1kg',
      description:
        'Granos alemanes de tostado lento en tambor con válvula aromática. Ideal para máquinas superautomáticas y bebidas con leche.',
      shippingSummary: 'Mensajería internacional estándar',
      specs: [
        { label: 'Método de tueste', value: 'Tambor tradicional' },
        { label: 'Origen', value: 'Honduras y Sudamérica' },
        { label: 'Recomendado para', value: 'Superautomáticas y Espresso' },
      ],
    },
    de: {
      name: 'Tchibo Barista Espresso & Caffè Crema 1kg Duo',
      description:
        'Traditionell langsam trommelgeröstete Bohnen mit Aromaventil. Ideal für Kaffeevollautomaten und gewerbliche Milchspezialitäten.',
      shippingSummary: 'Internationaler Standard-Kurierversand',
      specs: [
        { label: 'Röstverfahren', value: 'Traditionelle Trommelröstung' },
        { label: 'Herkunft', value: 'Honduras & Südamerika' },
        { label: 'Empfohlen für', value: 'Vollautomaten & Siebträger' },
      ],
    },
  },
  'hc-jacobs-bio-natura': {
    ar: {
      name: 'جاكوبس بيو ناتورا قهوة فلتر عضوية مطحونة 500 جم',
      description:
        'مزيج عضوي معتمد محمص لتحضير قهوة الفلتر والتقطير المتوازن، بحموضة لطيفة وحلاوة اللوز المحمص.',
      shippingSummary: 'يُشحن خلال يومي عمل',
      specs: [
        { label: 'الاعتماد', value: 'ملف مرجعي عضوي' },
        { label: 'نوع الطحن', value: 'طحن فلتر متوسط' },
        { label: 'المنشأ', value: 'بيرو وهندوراس' },
      ],
    },
    fr: {
      name: 'Jacobs Bio Natura Café Filtre Biologique Moulu 500g',
      description:
        'Assemblage biologique certifié torréfié pour l’extraction filtre et douce. Acidité légère et douceur d’amande grillée.',
      shippingSummary: 'Expédition sous 2 jours ouvrés',
      specs: [
        { label: 'Certification', value: 'Profil biologique de référence' },
        { label: 'Mouture', value: 'Filtre moyenne' },
        { label: 'Origine', value: 'Pérou & Honduras' },
      ],
    },
    es: {
      name: 'Jacobs Bio Natura Café de Filtro Orgánico Molido 500g',
      description:
        'Mezcla orgánica certificada tostada para filtro equilibrado y vertido manual. Acidez suave y dulzor de almendra tostada.',
      shippingSummary: 'Despacho en 2 días hábiles',
      specs: [
        { label: 'Certificación', value: 'Perfil de referencia orgánico' },
        { label: 'Molienda', value: 'Molienda media para filtro' },
        { label: 'Origen', value: 'Perú y Honduras' },
      ],
    },
    de: {
      name: 'Jacobs Bio Natura Bio-Filterkaffee Gemahlen 500g',
      description:
        'Zertifizierte Bio-Mischung für ausgewogenen Filter- und Pour-Over-Genuss. Milde Säure mit gerösteter Mandelsüße.',
      shippingSummary: 'Versand innerhalb von 2 Werktagen',
      specs: [
        { label: 'Zertifizierung', value: 'Bio-Referenzprofil' },
        { label: 'Mahlgrad', value: 'Mittlere Filtermahlung' },
        { label: 'Herkunft', value: 'Peru & Honduras' },
      ],
    },
  },
  'hc-starbucks-whole-bean-trio': {
    ar: {
      name: 'ثلاثي ستاربكس حبوب كاملة (بريكفاست، هاوس، بايك بليس)',
      description:
        'مجموعة من ثلاث عبوات حبوب كاملة من أمريكا اللاتينية بتحميص متوسط مع إيحاءات الكاكاو والبرالين المحمص والسكر البني.',
      shippingSummary: 'يتوفر الشحن الجوي والتوزيع الإقليمي',
      specs: [
        { label: 'الحجم', value: '3 × 340 جم حبوب كاملة' },
        { label: 'التحميص', value: 'تحميص متوسط' },
        { label: 'المنشأ', value: 'أمريكا اللاتينية' },
      ],
    },
    fr: {
      name: 'Trio Starbucks Grains Entiers (Breakfast, House, Pike Place)',
      description:
        'Collection de trois paquets de café en grains d’Amérique latine à torréfaction moyenne, notes de cacao, praliné grillé et sucre brun.',
      shippingSummary: 'Fret aérien et distribution régionale disponibles',
      specs: [
        { label: 'Format', value: '3 x 340g Grains Entiers' },
        { label: 'Torréfaction', value: 'Moyenne' },
        { label: 'Origine', value: 'Amérique latine' },
      ],
    },
    es: {
      name: 'Trío Starbucks Grano Entero (Breakfast, House, Pike Place)',
      description:
        'Colección de tres bolsas de grano entero de América Latina de tueste medio con notas de cacao, praliné tostado y azúcar moreno.',
      shippingSummary: 'Flete aéreo y distribución regional disponibles',
      specs: [
        { label: 'Formato', value: '3 x 340g Grano Entero' },
        { label: 'Tueste', value: 'Tueste Medio' },
        { label: 'Origen', value: 'América Latina' },
      ],
    },
    de: {
      name: 'Starbucks Ganze Bohne Trio (Breakfast, House, Pike Place)',
      description:
        'Dreier-Set ganzer Kaffeebohnen aus Lateinamerika mittlerer Röstung mit Noten von Kakao, geröstetem Praliné und braunem Zucker.',
      shippingSummary: 'Luftfracht & regionale Zustellung verfügbar',
      specs: [
        { label: 'Format', value: '3 x 340g Ganze Bohnen' },
        { label: 'Röstprofil', value: 'Mittlere Röstung' },
        { label: 'Herkunft', value: 'Lateinamerika' },
      ],
    },
  },
  'hc-keurig-donut-kcups-24': {
    ar: {
      name: 'كبسولات كوريغ K-Cup بنكهة النعناع والشوكولاتة البيضاء 24 كبسولة',
      description:
        'بودات أرابيكا موسمية خفيفة التحميص مصممة لآلات كوريغ الفردية بعبق النعناع المنعش والشوكولاتة البيضاء.',
      shippingSummary: 'يُشحن في كراتين أصلية مختومة',
      specs: [
        { label: 'تنسيق الكبسولة', value: 'كبسولة K-Cup أصلية (24 قطعة)' },
        { label: 'درجة التحميص', value: 'تحميص خفيف، منكّه' },
      ],
    },
    fr: {
      name: 'Dosettes Keurig K-Cup Peppermint Bark (Boîte de 24)',
      description:
        'Dosettes saisonnières d’Arabica léger aromatisé conçues pour les machines Keurig, aux notes de menthe poivrée et chocolat blanc.',
      shippingSummary: 'Expédié en cartons scellés',
      specs: [
        { label: 'Format', value: 'Dosette K-Cup authentique (24 unités)' },
        { label: 'Torréfaction', value: 'Claire, aromatisée' },
      ],
    },
    es: {
      name: 'Cápsulas Keurig K-Cup Peppermint Bark (Caja de 24)',
      description:
        'Cápsulas de temporada de Arábica ligero saborizado para cafeteras Keurig, con aroma a menta fresca y chocolate blanco.',
      shippingSummary: 'Se envía en cajas maestras selladas',
      specs: [
        { label: 'Formato', value: 'Cápsula K-Cup original (24 uds.)' },
        { label: 'Nivel de tueste', value: 'Tueste ligero, saborizado' },
      ],
    },
    de: {
      name: 'Keurig K-Cup Pods Peppermint Bark 24er-Box',
      description:
        'Saisonale hell geröstete Arabica-K-Cup-Pods für Keurig-Einzelportionssysteme mit Pfefferminz- und weißem Schokoladenaroma.',
      shippingSummary: 'Versand in versiegelten Umkartons',
      specs: [
        { label: 'Pod-Format', value: 'Original K-Cup Pod (24 Stk.)' },
        { label: 'Röstgrad', value: 'Helle Röstung, aromatisiert' },
      ],
    },
  },
  'hc-lor-soluble-jar-100g': {
    ar: {
      name: "لور كافيه سوليوبل قهوة سريعة الذوبان مجففة بالتجميد 100 جم",
      description:
        'بلورات قهوة فورية متوازنة وعطرية مجففة بالتجميد في برطمان زجاجي قابل لإعادة الاستخدام يكفي لحوالي 55 كوباً.',
      shippingSummary: 'تغليف زجاجي محمي ضد الصدمات',
      specs: [
        { label: 'المعالجة', value: 'حبيبات مجففة بالتجميد' },
        { label: 'الإنتاجية', value: 'حوالي 55 كوباً (100 جم)' },
        { label: 'الحدة', value: '5 (متوازن وعطري)' },
      ],
    },
    fr: {
      name: "L'OR Café Soluble Lyophilisé Bocal en Verre 100g",
      description:
        'Cristaux de café soluble lyophilisé équilibré & aromatique en bocal en verre réutilisable permettant de préparer environ 55 tasses.',
      shippingSummary: 'Emballage verre protégé antichoc',
      specs: [
        { label: 'Procédé', value: 'Granulés lyophilisés' },
        { label: 'Rendement', value: 'Env. 55 tasses (100g)' },
        { label: 'Intensité', value: '5 (Équilibré & Aromatique)' },
      ],
    },
    es: {
      name: "L'OR Café Soluble Liofilizado Frasco de Vidrio 100g",
      description:
        'Cristales de café instantáneo liofilizado equilibrado y aromático en frasco de vidrio reutilizable para unas 55 tazas.',
      shippingSummary: 'Embalaje protector antigolpes para vidrio',
      specs: [
        { label: 'Proceso', value: 'Gránulos liofilizados' },
        { label: 'Rendimiento', value: 'Aprox. 55 tazas (100g)' },
        { label: 'Intensidad', value: '5 (Equilibrado y Aromático)' },
      ],
    },
    de: {
      name: "L'OR Café Soluble Gefriergetrocknet Glas 100g",
      description:
        'Ausgewogene & aromatische gefriergetrocknete Kaffeekristalle im wiederverwendbaren Glas für ca. 55 Tassen.',
      shippingSummary: 'Stoßgeschützte Glas-Paketverpackung',
      specs: [
        { label: 'Verfahren', value: 'Gefriergetrocknetes Granulat' },
        { label: 'Ergiebigkeit', value: 'Ca. 55 Tassen (100g)' },
        { label: 'Intensität', value: '5 (Ausgewogen & Aromatisch)' },
      ],
    },
  },
  'hc-nescafe-assortment-bundle': {
    ar: {
      name: 'باقة نسكافيه التجارية المتنوعة (كلاسيك، جولد وروستري)',
      description:
        'تشكيلة ضيافة متعددة الصيغ تجمع بين نسكافيه كلاسيك الذائبة وأصابع جولد أرابيكا وأظرف 2 في 1 وعبوات روستري.',
      shippingSummary: 'متوفرة لتزويد الفنادق والمكاتب عالمياً',
      specs: [
        { label: 'العبوات المتضمنة', value: 'برطمانات، أصابع، علب، كبسولات' },
        { label: 'الاستخدام', value: 'الضيافة، المكاتب، التجزئة' },
      ],
    },
    fr: {
      name: 'Assortiment Commercial Nescafé Classic, Gold & Roastery',
      description:
        'Assortiment multi-formats pour l’hôtellerie réunissant Nescafé Classic soluble, bâtonnets Gold Arabica, sachets 2-en-1 et boîtes Roastery.',
      shippingSummary: 'Disponible pour hôtels et bureaux dans le monde entier',
      specs: [
        { label: 'Formats inclus', value: 'Bocaux, Sticks, Boîtes, Capsules' },
        { label: 'Usage', value: 'Hôtellerie, Bureaux, Vente au détail' },
      ],
    },
    es: {
      name: 'Surtido Comercial Nescafé Classic, Gold y Roastery',
      description:
        'Surtido multiformato para hostelería que combina Nescafé Classic soluble, sticks Gold Arábica, sobres 2 en 1 y latas Roastery.',
      shippingSummary: 'Disponible para suministro global a hoteles y oficinas',
      specs: [
        { label: 'Formatos incluidos', value: 'Frascos, Sticks, Latas, Cápsulas' },
        { label: 'Uso', value: 'Hostelería, Oficinas, Minorista' },
      ],
    },
    de: {
      name: 'Nescafé Classic, Gold & Roastery Handelssortiment',
      description:
        'Multiformat-Gastro-Sortiment mit Nescafé Classic löslich, Gold-Sticks, 2-in-1-Beuteln und Roastery-Dosen.',
      shippingSummary: 'Weltweit für Hotel- und Büroausstattung lieferbar',
      specs: [
        { label: 'Enthaltene Formate', value: 'Gläser, Sticks, Dosen, Kapseln' },
        { label: 'Einsatzbereich', value: 'Gastronomie, Büros, Einzelhandel' },
      ],
    },
  },
  'hc-commercial-espresso-2group': {
    ar: {
      name: 'آلة إسبريسو تجارية من الفولاذ المقاوم للصدأ بمجموعتي تحضير',
      description:
        'وحدة إسبريسو تجارية شاقة بمجموعتين مزودة بغلايات مشبعة مستقلة وتحكم PID مزدوج ومضخة دورانية وعصي بخار باردة الملمس.',
      shippingSummary: 'تسليم شحن بالصناديق الخشبية مع رافعة وفحص فني',
      specs: [
        { label: 'الغلايات', value: 'غلايتان مستقلتان من الستانلس ستيل (3.4 لتر / 7 لتر)' },
        { label: 'الطاقة الكهربائية', value: '220-240 فولت / 50-60 هرتز / 4,600 واط' },
        { label: 'المضخة', value: 'مضخة ريشة دورانية تجارية' },
        { label: 'السباكة', value: 'خط مباشر 3/8 بوصة BSP + تصريف' },
      ],
    },
    fr: {
      name: 'Machine Expresso Commerciale Inox 2 Groupes',
      description:
        'Machine expresso commerciale 2 groupes haute capacité avec chaudières indépendantes saturées, double PID, pompe rotative et buses vapeur froides.',
      shippingSummary: 'Livraison fret en caisse avec hayon élévateur',
      specs: [
        { label: 'Chaudières', value: 'Double chaudière inox indépendante (3,4L / 7L)' },
        { label: 'Alimentation', value: '220-240V / 50-60Hz / 4 600W' },
        { label: 'Pompe', value: 'Pompe rotative à palettes commerciale' },
        { label: 'Raccordement', value: 'Arrivée directe 3/8" BSP + Vidange' },
      ],
    },
    es: {
      name: 'Máquina Espresso Comercial Acero Inoxidable 2 Grupos',
      description:
        'Unidad espresso comercial de 2 grupos con calderas saturadas independientes, doble control PID, bomba rotativa y lanzas de vapor frías al tacto.',
      shippingSummary: 'Entrega en caja de madera con plataforma elevadora',
      specs: [
        { label: 'Calderas', value: 'Doble caldera inoxidable independiente (3.4L / 7L)' },
        { label: 'Potencia', value: '220-240V / 50-60Hz / 4.600W' },
        { label: 'Bomba', value: 'Bomba rotativa comercial' },
        { label: 'Conexión', value: 'Línea directa 3/8" BSP + Desagüe' },
      ],
    },
    de: {
      name: 'Zweigruppige Gewerbe-Espressomaschine aus Edelstahl',
      description:
        'Hochleistungs-Siebträgermaschine mit gesättigten Doppelkesseln, dualer PID-Steuerung, Rotationspumpe und Cool-Touch-Dampflanzen.',
      shippingSummary: 'Speditionslieferung in Holzkiste inkl. Hebebühne',
      specs: [
        { label: 'Kessel', value: 'Zwei unabhängige Edelstahlkessel (3,4L / 7L)' },
        { label: 'Leistung', value: '220-240V / 50-60Hz / 4.600W' },
        { label: 'Pumpe', value: 'Gewerbliche Rotationspumpe' },
        { label: 'Anschluss', value: 'Festwasser 3/8" BSP + Ablauf' },
      ],
    },
  },
  'hc-etzmax-barista-station-kit': {
    ar: {
      name: 'مطحنة EtzMAX أحادية الجرعة وطقم معايرة الباريستا الكامل',
      description:
        'حزمة عمل إسبريسو متكاملة تجمع بين مطحنة دقيقة منخفضة الاحتباس مع صندوق تفريغ ستانلس ومكبس خشبي معاير وموزع وميزان رقمي 0.1 جم.',
      shippingSummary: 'بريد سريع مؤمّن مع خيار قابس الجهد (EU/UK/US)',
      specs: [
        { label: 'الإكسسوارات المرفقة', value: 'مكبس، موزع، صندوق تفريغ، ميزان 0.1 جم، إبريق' },
        { label: 'الضبط', value: 'طوق ضبط ميكرومتري متدرج لا نهائي' },
        { label: 'الجهد الكهربائي', value: '110 فولت أو 230 فولت قابل للاختيار' },
      ],
    },
    fr: {
      name: 'Moulin Mono-Dose EtzMAX & Kit de Calibration Barista',
      description:
        'Station expresso complète combinant un moulin de précision à faible rétention avec tiroir à marc inox, tasseur bois calibré, répartiteur et balance 0,1g.',
      shippingSummary: 'Coursier assuré avec choix de prise (EU/UK/US)',
      specs: [
        { label: 'Accessoires inclus', value: 'Tasseur, Répartiteur, Tiroir à marc, Balance 0,1g, Pichet' },
        { label: 'Réglage', value: 'Bague micrométrique en continu' },
        { label: 'Tension', value: '110V ou 230V au choix' },
      ],
    },
    es: {
      name: 'Molinillo Monodosis EtzMAX y Kit de Calibración Barista',
      description:
        'Estación completa de espresso que combina un molinillo de precisión con cajón de posos inoxidable, prensador de nogal, nivelador y báscula 0.1g.',
      shippingSummary: 'Mensajería asegurada con selección de enchufe (EU/UK/US)',
      specs: [
        { label: 'Accesorios incluidos', value: 'Prensador, Distribuidor, Cajón, Báscula 0.1g, Jarra' },
        { label: 'Ajuste', value: 'Anillo micrométrico continuo' },
        { label: 'Voltaje', value: '110V o 230V seleccionable' },
      ],
    },
    de: {
      name: 'EtzMAX Single-Dose Mühle & Barista-Kalibrierungs-Set',
      description:
        'Komplettes Espresso-Set aus präziser Low-Retention-Mühle, Edelstahl-Abklopfbehälter, Walnuss-Tamper, Distributor, 0,1g-Waage und Kännchen.',
      shippingSummary: 'Versicherter Kurier inkl. Steckerwahl (EU/UK/US)',
      specs: [
        { label: 'Enthaltenes Zubehör', value: 'Tamper, Distributor, Knock-Box, 0,1g-Waage, Kännchen' },
        { label: 'Verstellung', value: 'Stufenloser Mikrometerring' },
        { label: 'Spannung', value: '110V oder 230V wählbar' },
      ],
    },
  },
  'hc-barista-tamper-scale-set': {
    ar: {
      name: 'طقم مكبس الجوز 58.5 مم وموزع وميزان ومفرغ باريستا',
      description:
        'أدوات تحضير باريستا احترافية بقطر 58.5 مم تشمل مكبساً بمقبض الجوز وموزعاً قابلاً للتعديل وفرشة سيليكون وإبريق حليب وميزان مؤقت.',
      shippingSummary: 'يشحن عالمياً في حشوة رغوية واقية',
      specs: [
        { label: 'قطر القاعدة', value: '58.5 مم ستانلس ستيل' },
        { label: 'دقة الميزان', value: '0.1 جم مع مؤقت تلقائي' },
        { label: 'المواد', value: 'ستانلس ستيل 304، خشب جوز، سيليكون غذائي' },
      ],
    },
    fr: {
      name: 'Coffret Tasseur Noyer 58,5 mm, Répartiteur, Balance & Tiroir',
      description:
        'Ensemble de préparation expresso 58,5 mm comprenant un tasseur manche noyer, répartiteur réglable, tapis silicone, pichet 350 ml et balance.',
      shippingSummary: 'Expédition mondiale sous mousse protectrice',
      specs: [
        { label: 'Diamètre', value: '58,5 mm Acier Inoxydable' },
        { label: 'Précision balance', value: '0,1g avec minuteur automatique' },
        { label: 'Matériaux', value: 'Inox 304, Noyer, Silicone alimentaire' },
      ],
    },
    es: {
      name: 'Set de Prensador Nogal 58.5 mm, Nivelador, Báscula y Cajón',
      description:
        'Suite de preparación espresso de 58.5 mm con prensador en nogal e inoxidable, distribuidor ajustable, alfombrilla de silicona, jarra y báscula.',
      shippingSummary: 'Envío mundial en estuche de espuma protectora',
      specs: [
        { label: 'Diámetro base', value: '58.5 mm Acero Inoxidable' },
        { label: 'Precisión báscula', value: '0.1g con temporizador automático' },
        { label: 'Materiales', value: 'Acero 304, Nogal, Silicona alimentaria' },
      ],
    },
    de: {
      name: '58,5mm Walnuss-Tamper, Leveler, Waage & Abklopfbox-Set',
      description:
        'Turniergerechtes 58,5mm Barista-Set mit Walnuss-Tamper, verstellbarem Distributor, Silikonmatte, 350ml Milchkännchen und Timer-Waage.',
      shippingSummary: 'Weltweiter Versand in Schutzschaum-Einlage',
      specs: [
        { label: 'Basisdurchmesser', value: '58,5mm Edelstahl' },
        { label: 'Waagenpräzision', value: '0,1g mit Auto-Tare Shot-Timer' },
        { label: 'Materialien', value: '304 Edelstahl, Walnuss, Lebensmittelsilikon' },
      ],
    },
  },
  'hc-voglia-chocolate-syrup': {
    ar: {
      name: 'شراب الشوكولاتة الإيطالية للباريستا Voglia سعة 1.05 لتر',
      description:
        'شراب كاكاو داكن غني مصمم لمشروبات الموكا الساخنة والإسبريسو المثلج والفرابيه والحلويات دون تكتل الحليب المبخر.',
      shippingSummary: 'تعبئة كرتونية (6 أو 12 زجاجة) لتزويد المقاهي',
      specs: [
        { label: 'الحجم', value: '1.05 لتر (35.5 أونصة سائلة)' },
        { label: 'الاستخدام', value: 'موكا، كولد برو، ميلك شيك، حلويات' },
      ],
    },
    fr: {
      name: 'Sirop Barista Chocolat Italien Voglia 1,05L',
      description:
        'Sirop cacao noir intense formulé pour mokas chauds, expressos glacés, frappés et pâtisserie sans cailler le lait chaud.',
      shippingSummary: 'Conditionné en cartons (6 ou 12 bouteilles) pour cafés',
      specs: [
        { label: 'Contenance', value: '1,05 Litre (35,5 Fl Oz)' },
        { label: 'Application', value: 'Moka, Cold Brew, Milkshakes, Desserts' },
      ],
    },
    es: {
      name: 'Sirope Barista de Chocolate Italiano Voglia 1.05L',
      description:
        'Sirope de cacao oscuro formulado para mochas calientes, espresso frío, frappés y repostería sin cortar la leche vaporizada.',
      shippingSummary: 'Empacado en cajas (6 o 12 botellas) para cafeterías',
      specs: [
        { label: 'Volumen', value: '1,05 Litros (35.5 Fl Oz)' },
        { label: 'Aplicación', value: 'Mocha, Cold Brew, Batidos, Postres' },
      ],
    },
    de: {
      name: 'Voglia Italienischer Schokoladen-Baristasirup 1,05L',
      description:
        'Reichhaltiger dunkler Kakaosirup für heiße Mochas, Eiskaffee, Frappés und Desserts ohne Ausflocken in heißer Milch.',
      shippingSummary: 'Kartonware (6 oder 12 Flaschen) für die Gastronomie',
      specs: [
        { label: 'Volumen', value: '1,05 Liter (35,5 Fl Oz)' },
        { label: 'Einsatzbereich', value: 'Mocha, Cold Brew, Shakes, Desserts' },
      ],
    },
  },
  'hc-industrial-drum-roaster-30kg': {
    ar: {
      name: 'محمصة قهوة صناعية بالأسطوانة الحديدية الزهر سعة 30 كجم',
      description:
        'محمصة تجارية سعة 30 كجم لكل دفعة مع ملقم هوائي للبن الأخضر وصينية تبريد مثقبة وإعصار قشور ومنفذ بيانات Artisan/Cropster.',
      shippingSummary: 'شحن بحري بالحاويات FOB؛ يتطلب عرض سعر RFQ للتركيب',
      specs: [
        { label: 'سعة الدفعة', value: '10 - 30 كجم لكل دفعة (~120 كجم/ساعة)' },
        { label: 'مصدر الحرارة', value: 'موقد غاز مسبق الخلط قابل للتعديل' },
        { label: 'القياس عن بُعد', value: 'مجسات حرارة K-Type + ModBus' },
      ],
    },
    fr: {
      name: 'Torréfacteur Industriel à Tambour Fonte 30kg',
      description:
        'Torréfacteur commercial de 30 kg/lot avec chargeur pneumatique de café vert, bac de refroidissement, cyclone à pellicules et télémétrie USB Artisan/Cropster.',
      shippingSummary: 'Fret maritime FOB / conteneur ; RFQ requis pour installation',
      specs: [
        { label: 'Capacité par lot', value: '10 - 30 kg/lot (~120 kg/h)' },
        { label: 'Source thermique', value: 'Brûleur gaz prémix modulant' },
        { label: 'Télémétrie', value: 'Sondes K-Type Grain/Air + ModBus' },
      ],
    },
    es: {
      name: 'Tostador Industrial de Tambor en Hierro Fundido 30kg',
      description:
        'Tostador comercial de 30 kg por lote con cargador neumático de grano verde, bandeja enfriadora motorizada, ciclón de cascarilla y puerto Artisan/Cropster.',
      shippingSummary: 'Flete marítimo FOB en contenedor; requiere RFQ para instalación',
      specs: [
        { label: 'Capacidad de lote', value: '10 - 30 kg por lote (~120 kg/h)' },
        { label: 'Fuente de calor', value: 'Quemador de gas premezclado modulante' },
        { label: 'Telemetría', value: 'Sondas K-Type Grano/Aire + ModBus' },
      ],
    },
    de: {
      name: '30kg Industrieller Gusseisen-Trommelkaffeeröster',
      description:
        'Gewerblicher 30kg-Chargenröster mit pneumatischem Rohkaffeelader, perforiertem Kühlsieb, Spreuzyklon und USB Artisan/Cropster-Telemetrie.',
      shippingSummary: 'FOB Seefracht / Container; RFQ für Inbetriebnahme erforderlich',
      specs: [
        { label: 'Chargengröße', value: '10 - 30 kg pro Charge (~120 kg/Std.)' },
        { label: 'Heizsystem', value: 'Modulierender Vormisch-Gasbrenner' },
        { label: 'Telemetrie', value: 'K-Typ Bohnen-/Abluftfühler + ModBus' },
      ],
    },
  },
  'hc-roastery-green-lot-60kg': {
    ar: {
      name: 'شوال بن أخضر برازيلي سيرادو أرابيكا 60 كجم للتصدير',
      description:
        'أرابيكا طبيعية غير محمصة مقاس 17/18 NY2 معبأة في أكياس خيش ببطانة GrainPro سعة 60 كجم للمحامص التجارية (رطوبة 11.2%).',
      shippingSummary: 'استلام مستودعي على منصات أو شحن LTL',
      specs: [
        { label: 'مقاس الحبة', value: '17/18 Strict Soft' },
        { label: 'نسبة الرطوبة', value: '11.2% (بطانة GrainPro)' },
        { label: 'المحصول', value: 'محصول 2026 الحالي' },
      ],
    },
    fr: {
      name: 'Sac Jute Export Café Vert Brésil Cerrado Arabica 60kg',
      description:
        'Arabica vert naturel calibre 17/18 NY2 conditionné en sacs de jute 60 kg doublés GrainPro pour torréfacteurs commerciaux. Humidité 11,2%.',
      shippingSummary: 'Enlèvement palette entrepôt ou fret LTL',
      specs: [
        { label: 'Crible', value: '17/18 Strict Soft' },
        { label: 'Humidité', value: '11,2% (Doublure GrainPro)' },
        { label: 'Récolte', value: 'Récolte courante 2026' },
      ],
    },
    es: {
      name: 'Saco de Yute Exportación Café Verde Brasil Cerrado 60kg',
      description:
        'Arábica natural sin tostar malla 17/18 NY2 en sacos de yute de 60 kg con forro GrainPro para tostadores comerciales. Humedad 11.2%.',
      shippingSummary: 'Recogida paletizada o transporte LTL',
      specs: [
        { label: 'Malla', value: '17/18 Strict Soft' },
        { label: 'Humedad', value: '11.2% (Forro GrainPro)' },
        { label: 'Cosecha', value: 'Cosecha actual 2026' },
      ],
    },
    de: {
      name: 'Brasilien Cerrado Rohkaffee Arabica 60kg Jutesack',
      description:
        'Ungerösteter Screen 17/18 NY2 Natural-Arabica im 60kg Jutesack mit GrainPro-Inliner für gewerbliche Röstereien. Feuchtigkeit 11,2%.',
      shippingSummary: 'Palettenabholung oder LTL-Spedition',
      specs: [
        { label: 'Siebgröße', value: '17/18 Strict Soft' },
        { label: 'Restfeuchte', value: '11,2% (GrainPro-Inliner)' },
        { label: 'Ernte', value: 'Aktuelle Ernte 2026' },
      ],
    },
  },
  'hc-arabic-dallah-cardamom-set': {
    ar: {
      name: 'طقم دلة نحاسية منقوشة وفناجين بورسلين وهيل أخضر للضيافة',
      description:
        'دلة تقديم نحاسية منقوشة بدرجة الضيافة مع ستة فناجين بورسلين وصينية نحاسية وعلبة خشبية محفورة ومرجع قهوة عربية بالهيل.',
      shippingSummary: 'شحن سريع عالمي مع تغليف هدايا مخصص',
      specs: [
        { label: 'سعة الدلة', value: '850 مل نحاس منقوش يدوياً' },
        { label: 'الفناجين', value: '6 فناجين بورسلين تقليدية' },
        { label: 'تقاليد المنشأ', value: 'شبه الجزيرة العربية وبلاد الشام' },
      ],
    },
    fr: {
      name: 'Coffret Dallah Laiton Gravé, Tasses Porcelaine & Cardamome',
      description:
        'Dallah de service en laiton gravé qualité hôtelière accompagné de six tasses finjan en porcelaine, plateau laiton et café arabe à la cardamome.',
      shippingSummary: 'Coursier mondial avec coffret cadeau protégé',
      specs: [
        { label: 'Capacité Dallah', value: '850 ml Laiton gravé main' },
        { label: 'Tasses', value: '6 tasses Finjan en porcelaine' },
        { label: 'Tradition', value: 'Péninsule Arabique & Levant' },
      ],
    },
    es: {
      name: 'Juego Artesanal Dallah de Latón, Tazas Finjan y Cardamomo',
      description:
        'Cafetera Dallah grabada en latón para hostelería acompañada de seis tazas finjan de porcelana, bandeja de latón y café árabe con cardamomo.',
      shippingSummary: 'Mensajería mundial en caja de regalo reforzada',
      specs: [
        { label: 'Capacidad Dallah', value: '850 ml Latón grabado a mano' },
        { label: 'Tazas', value: '6 tazas Finjan de porcelana' },
        { label: 'Tradición de origen', value: 'Península Arábiga y Levante' },
      ],
    },
    de: {
      name: 'Handgravierte Messing-Dallah, Porzellan-Finjans & Kardamom-Set',
      description:
        'Gravierte Messing-Servierkanne in Gastronomiequalität mit sechs Porzellan-Finjan-Tassen, Messingtablett, Holzbox und arabischem Kaffee.',
      shippingSummary: 'Weltweiter Kurierversand in spezieller Geschenkbox',
      specs: [
        { label: 'Kannen-Kapazität', value: '850 ml handgraviertes Messing' },
        { label: 'Tassen', value: '6 Porzellan-Finjan-Tassen' },
        { label: 'Herkunftstradition', value: 'Arabische Halbinsel & Levante' },
      ],
    },
  },
  'hc-excelsa-rare-single-origin': {
    ar: {
      name: 'محصول نباتي نادر إكسلسا ليبيريكا منشأ واحد 500 جم',
      description:
        'حبوب Coffea liberica var. dewevrei النادرة بإيحاءات الجاك فروت والبرقوق الداكن والكاكاو المدخن للتحضير المختص وخلطات الإسبريسو.',
      shippingSummary: 'شحن جوي أسبوعي للدفعات الصغيرة',
      specs: [
        { label: 'الفصيلة', value: 'Coffea liberica var. dewevrei (إكسلسا)' },
        { label: 'المعالجة', value: 'مجفف طبيعياً بالشمس' },
        { label: 'طابع النكهة', value: 'توت لاذع، جاك فروت، كاكاو خشبي' },
      ],
    },
    fr: {
      name: 'Lot Botanique Rare Excelsa Liberica Origine Unique 500g',
      description:
        'Grains rares Coffea liberica var. dewevrei offrant des notes de jacquier, prune noire et cacao fumé pour méthodes douces ou assemblages.',
      shippingSummary: 'Expédition aérienne hebdomadaire en petits lots',
      specs: [
        { label: 'Espèce', value: 'Coffea liberica var. dewevrei (Excelsa)' },
        { label: 'Procédé', value: 'Naturel séché au soleil' },
        { label: 'Profil aromatique', value: 'Baies acidulées, Jacquier, Cacao' },
      ],
    },
    es: {
      name: 'Lote Botánico Raro Excelsa Liberica Origen Único 500g',
      description:
        'Granos raros de Coffea liberica var. dewevrei con notas de yaca, ciruela oscura y cacao ahumado para filtrados únicos o mezclas espresso.',
      shippingSummary: 'Despacho aéreo semanal en pequeños lotes',
      specs: [
        { label: 'Especie', value: 'Coffea liberica var. dewevrei (Excelsa)' },
        { label: 'Proceso', value: 'Natural secado al sol' },
        { label: 'Perfil de sabor', value: 'Baya ácida, Yaca, Cacao amaderado' },
      ],
    },
    de: {
      name: 'Seltenes Excelsa Liberica Botanik-Los Single Origin 500g',
      description:
        'Seltene Bohnen der Art Coffea liberica var. dewevrei mit Noten von Jackfrucht, dunkler Pflaume und rauchigem Kakao.',
      shippingSummary: 'Wöchentlicher Kleinchargen-Luftversand',
      specs: [
        { label: 'Art', value: 'Coffea liberica var. dewevrei (Excelsa)' },
        { label: 'Aufbereitung', value: 'Sonnengetrocknet (Natural)' },
        { label: 'Geschmacksprofil', value: 'Herb-fruchtige Beere, Jackfrucht, Kakao' },
      ],
    },
  },
  'hc-e61-gasket-pump-maintenance-kit': {
    ar: {
      name: 'طقم صيانة مجموعة E61 التجارية (جوانات، مصافي ومضخة)',
      description:
        'طقم صيانة وقائية لمجموعات E61 التجارية: جوانات سيليكون غذائي 8.5 مم ومصافي دش دقيقة وأختام مضخة دورانية نحاسية.',
      shippingSummary: 'شحن في نفس اليوم لطلبات الفنيين',
      specs: [
        { label: 'التوافق', value: 'مجموعات E61 (Faema, Rocket, ECM, Vibiemme)' },
        { label: 'مادة الجوان', value: 'سيليكون 8.5 مم مقاوم للحرارة' },
        { label: 'المحتويات', value: '4 جوانات، 2 مصفاة، 1 ختم مضخة نحاسي' },
      ],
    },
    fr: {
      name: 'Kit Maintenance Groupe E61 Commercial (Joints, Douchette & Pompe)',
      description:
        'Kit de maintenance préventive E61 : joints silicone alimentaire 8,5 mm, douchettes de précision type IMS et joints de pompe rotative en laiton.',
      shippingSummary: 'Expédition le jour même pour les techniciens',
      specs: [
        { label: 'Compatibilité', value: 'Groupes E61 (Faema, Rocket, ECM, Vibiemme)' },
        { label: 'Matériau joint', value: 'Silicone 8,5 mm haute température' },
        { label: 'Contenu', value: '4x Joints, 2x Douchettes, 1x Joint by-pass laiton' },
      ],
    },
    es: {
      name: 'Kit Mantenimiento Grupo E61 Comercial (Juntas, Ducha y Bomba)',
      description:
        'Kit preventivo para grupos E61: juntas de silicona alimentaria de 8.5 mm, duchas de precisión y sellos de bomba rotativa de latón.',
      shippingSummary: 'Envío el mismo día para pedidos de servicio técnico',
      specs: [
        { label: 'Compatibilidad', value: 'Grupos E61 (Faema, Rocket, ECM, Vibiemme)' },
        { label: 'Material de junta', value: 'Silicona 8.5 mm resistente al calor' },
        { label: 'Incluye', value: '4x Juntas, 2x Duchas, 1x Sello de latón' },
      ],
    },
    de: {
      name: 'E61 Brühgruppen-Wartungskit (Dichtungen, Duschsieb & Pumpe)',
      description:
        'Präventives Wartungsset für E61-Brühgruppen: 8,5mm Lebensmittelsilikon-Dichtungen, Präzisions-Duschsiebe und Messing-Pumpendichtungen.',
      shippingSummary: 'Tagfertiger Versand für Servicetechniker',
      specs: [
        { label: 'Kompatibilität', value: 'E61 Brühgruppen (Faema, Rocket, ECM, Vibiemme)' },
        { label: 'Dichtungsmaterial', value: 'Hitzebeständiges Silikon 8,5mm' },
        { label: 'Inhalt', value: '4x Dichtungen, 2x Duschsiebe, 1x Bypass-Dichtung' },
      ],
    },
  },
  'hc-nespresso-aluminum-capsules-60': {
    ar: {
      name: 'كبسولات نسبريسو ألمنيوم مؤكسد (عبوة 60 كبسولة)',
      description:
        'كبسولات قهوة ألمنيوم محكمة الإغلاق وقابلة لإعادة التدوير بدرجات حدة من 5 إلى 11، مصممة لكريما بندقية كثيفة واستخلاص متجانس.',
      shippingSummary: 'تشحن عالمياً في عبوات محكمة الختم',
      specs: [
        { label: 'مادة الكبسولة', value: 'ألمنيوم مؤكسد قابل للتدوير 100%' },
        { label: 'التشكيلة', value: '6 أنابيب × 10 كبسولات (60 إجمالاً)' },
        { label: 'ملف المنشأ', value: 'كولومبيا وإثيوبيا ونيكاراغوا' },
      ],
    },
    fr: {
      name: 'Capsules Aluminium Anodisé Compatibles Nespresso (Lot de 60)',
      description:
        'Capsules en aluminium hermétiques et recyclables d’intensités 5 à 11. Conçues pour une crème dense couleur noisette et une extraction constante.',
      shippingSummary: 'Expédié mondialement en étuis scellés',
      specs: [
        { label: 'Matériau capsule', value: 'Aluminium anodisé 100% recyclable' },
        { label: 'Assortiment', value: '6 étuis x 10 capsules (60 au total)' },
        { label: 'Origines', value: 'Colombie, Éthiopie & Nicaragua' },
      ],
    },
    es: {
      name: 'Cápsulas de Aluminio Anodizado Nespresso (Caja de 60)',
      description:
        'Cápsulas herméticas reciclables de aluminio anodizado de intensidades 5 a 11, diseñadas para obtener crema densa y extracción constante.',
      shippingSummary: 'Envío global en cajas precintadas',
      specs: [
        { label: 'Material', value: 'Aluminio anodizado 100% reciclable' },
        { label: 'Surtido', value: '6 estuches x 10 cápsulas (60 uds.)' },
        { label: 'Perfil de origen', value: 'Colombia, Etiopía y Nicaragua' },
      ],
    },
    de: {
      name: 'Eloxierte Aluminium-Kapseln für Nespresso (60er-Pack)',
      description:
        'Luftdicht versiegelte recycelbare Aluminiumkapseln in den Intensitäten 5 bis 11 für dichte Haselnuss-Crema und konstante Extraktion.',
      shippingSummary: 'Weltweiter Versand in versiegelten Stangenkartons',
      specs: [
        { label: 'Kapselmaterial', value: '100% recycelbares eloxiertes Aluminium' },
        { label: 'Sortiment', value: '6 Stangen à 10 Kapseln (60 Stk.)' },
        { label: 'Herkunftsprofil', value: 'Kolumbien, Äthiopien & Nicaragua' },
      ],
    },
  },
  'hc-rocket-e61-walnut-espresso-machine': {
    ar: {
      name: 'آلة إسبريسو Rocket E61 مزدوجة الغلاية بتطعيم خشب الجوز',
      description:
        'آلة إسبريسو احترافية من الفولاذ المقاوم للصدأ AISI 304 بنظام E61 ومقابض بخار يدوية من خشب الجوز الأمريكي وحامل فلتر مكشوف ومقياسي ضغط.',
      shippingSummary: 'صندوق رغوي على منصة مع توصيل سريع مؤمّن',
      specs: [
        { label: 'مجموعة التحضير', value: 'E61 تجارية من النحاس المطلي بالكروم' },
        { label: 'الغلايات', value: 'غلايتا ستانلس معزولتان بتحكم PID مزدوج' },
        { label: 'حامل الفلتر', value: '58 مم خشب جوز مكشوف + مزدوج الصنبور' },
      ],
    },
    fr: {
      name: 'Machine Expresso Prosumer Rocket E61 Double Chaudière (Noyer)',
      description:
        'Machine expresso E61 en acier inoxydable poli miroir AISI 304 avec manettes rotatives en noyer américain, porte-filtre sans fond et double manomètre.',
      shippingSummary: 'Caisse mousse palettisée avec livraison express assurée',
      specs: [
        { label: 'Groupe', value: 'Laiton chromé E61 commercial' },
        { label: 'Chaudières', value: 'Double chaudière inox isolée PID' },
        { label: 'Porte-filtre', value: '58 mm Noyer sans fond + double bec' },
      ],
    },
    es: {
      name: 'Máquina Espresso Rocket E61 Doble Caldera (Acabado Nogal)',
      description:
        'Máquina espresso termosifón E61 en acero inoxidable pulido AISI 304 con perillas torneadas en nogal americano, portafiltro sin fondo y manómetros duales.',
      shippingSummary: 'Caja protectora paletizada con entrega exprés asegurada',
      specs: [
        { label: 'Grupo', value: 'Latón cromado comercial E61' },
        { label: 'Calderas', value: 'Doble caldera inoxidable aislada con PID' },
        { label: 'Portafiltro', value: '58 mm Nogal sin fondo + doble salida' },
      ],
    },
    de: {
      name: 'Rocket E61 Dualboiler-Espressomaschine (Walnuss-Ausführung)',
      description:
        'Hochglanzpolierte AISI 304 Edelstahl-Espressomaschine mit E61-Brühgruppe, gedrechselten Walnuss-Drehventilen, bodenlosem Siebträger und Doppelmanometer.',
      shippingSummary: 'Palettierter Schaumstoff-Versand per versichertem Express',
      specs: [
        { label: 'Brühgruppe', value: 'Gewerbliche E61 verchromtes Messing' },
        { label: 'Kessel', value: 'Doppelter PID-isolierter Edelstahlkessel' },
        { label: 'Siebträger', value: '58mm Walnuss bodenlos + Zweierauslauf' },
      ],
    },
  },
  'hc-v60-gooseneck-pourover-station': {
    ar: {
      name: 'محطة تقطير يدوي: غلاية عنق الإوزة ومقطر زجاجي V60 وميزان',
      description:
        'طقم تقطير يدوي متكامل يضم غلاية عنق الإوزة بمقياس حرارة بلون أسود مطفي ومقطر زجاج بورسليكات 600 مل وميزان رقمي بدقة 0.1 جم.',
      shippingSummary: 'تغليف مزدوج لحماية الزجاج مع تتبع عالمي',
      specs: [
        { label: 'سعة الغلاية', value: '900 مل ستانلس 304 أسود مطفي' },
        { label: 'دقة الميزان', value: '0.1 جم مع مؤقت تلقائي للتحضير' },
        { label: 'الإبريق', value: '600 مل زجاج بورسليكات حراري' },
      ],
    },
    fr: {
      name: 'Kit Méthode Douce : Bouilloire Col de Cygne, V60 Verre & Balance',
      description:
        'Ensemble complet d’extraction filtre comprenant une bouilloire col de cygne noir mat avec thermomètre, un cône en borosilicate, une carafe 600 ml et une balance 0,1g.',
      shippingSummary: 'Double carton de protection verre ; suivi mondial',
      specs: [
        { label: 'Capacité bouilloire', value: '900 ml Acier 304 noir mat' },
        { label: 'Précision balance', value: '0,1g avec minuteur intégré' },
        { label: 'Carafe', value: '600 ml Verre borosilicate thermique' },
      ],
    },
    es: {
      name: 'Estación Pour-Over: Hervidor Cuello de Cisne, V60 y Báscula',
      description:
        'Kit manual completo de filtrado con hervidor cuello de cisne negro mate con termómetro, gotero de borosilicato, jarra de 600 ml y báscula 0.1g.',
      shippingSummary: 'Doble caja protectora para vidrio con seguimiento global',
      specs: [
        { label: 'Capacidad hervidor', value: '900 ml Acero 304 negro mate' },
        { label: 'Precisión báscula', value: '0.1g con temporizador de extracción' },
        { label: 'Jarra', value: '600 ml Vidrio borosilicato térmico' },
      ],
    },
    de: {
      name: 'Schwanenhals-Kessel, geripptes Glas-V60 & Brühwaagen-Set',
      description:
        'Komplettes Handfilter-Brühset bestehend aus mattschwarzem Schwanenhalskessel mit Thermometer, Borosilikat-Tropfer, 600ml Glaskanne und 0,1g-Waage.',
      shippingSummary: 'Doppelkarton-Glasschutz mit weltweiter Sendungsverfolgung',
      specs: [
        { label: 'Kesselvolumen', value: '900ml mattschwarzer 304 Edelstahl' },
        { label: 'Waagenpräzision', value: '0,1g Auflösung mit Brüh-Timer' },
        { label: 'Karaffe', value: '600ml hitzebeständiges Borosilikatglas' },
      ],
    },
  },
  'hc-eureka-on-demand-flat-grinder': {
    ar: {
      name: 'مطحنة يوريكا التجارية الفورية بتروس مسطحة 65 مم أسود مطفي',
      description:
        'مطحنة إسبريسو تجارية هادئة وعالية السرعة بتروس فولاذية مسطحة 65 مم وشاشة لمس لجرعة فردية ومزدوجة وهوبّر 1.2 كجم.',
      shippingSummary: 'تشحن عالمياً بإصدار أوروبي 230 فولت أو أمريكي 115 فولت',
      specs: [
        { label: 'قطر التروس', value: '65 مم فولاذ مسطح مقسى' },
        { label: 'الإنتاجية', value: '2.7 – 3.5 جم/ثانية' },
        { label: 'سعة الهوبّر', value: '1,200 جم بولي كربونات مدخن' },
      ],
    },
    fr: {
      name: 'Moulin Commercial Eureka 65 mm Noir Mat à la Demande',
      description:
        'Moulin expresso silencieux haute vitesse avec meules plates en acier trempé 65 mm, dosage tactile simple/double, trémie 1,2 kg et fourche réglable.',
      shippingSummary: 'Expédition mondiale en configuration EU 230V ou US 115V',
      specs: [
        { label: 'Diamètre meules', value: '65 mm Acier plat trempé' },
        { label: 'Débit', value: '2,7 – 3,5 g/sec' },
        { label: 'Capacité trémie', value: '1 200g Polycarbonate fumé' },
      ],
    },
    es: {
      name: 'Molinillo Comercial Eureka 65 mm Negro Mate On-Demand',
      description:
        'Molinillo espresso silencioso con muelas planas de acero templado de 65 mm, dosificación táctil simple/doble, tolva de 1.2 kg y horquilla ajustable.',
      shippingSummary: 'Envío mundial en versión EU 230V o US 115V',
      specs: [
        { label: 'Diámetro de muelas', value: '65 mm Acero plano endurecido' },
        { label: 'Rendimiento', value: '2.7 – 3.5 g/seg' },
        { label: 'Capacidad tolva', value: '1.200g Policarbonato ahumado' },
      ],
    },
    de: {
      name: 'Eureka 65mm Mattschwarz On-Demand Gewerbemühle',
      description:
        'Leise, schnelle Gewerbe-Espressomühle mit 65mm gehärteten Stahl-Mahlscheiben, Touch-Display für Einzel-/Doppelbezug und 1,2kg Bohnenbehälter.',
      shippingSummary: 'Weltweiter Versand als EU 230V oder US 115V Variante',
      specs: [
        { label: 'Mahlscheiben', value: '65mm gehärteter Flachstahl' },
        { label: 'Durchsatz', value: '2,7 – 3,5 g/Sek.' },
        { label: 'Behältervolumen', value: '1.200g getöntes Polycarbonat' },
      ],
    },
  },
  'hc-solid-oak-cafe-furniture-cup-package': {
    ar: {
      name: 'باقة أثاث مقهى من البلوط الصلب مع كراسي جلدية و1000 كوب سفري',
      description:
        'باقة تجهيز مقهى متكاملة تشمل 4 طاولات بلوط أبيض صلب مع قواعد فولاذية، و8 كراسي جلدية، و1,000 كوب كرافت مزدوج الجدار بالأغطية.',
      shippingSummary: 'شحن مغلف بالبطانيات على منصة أو حاوية مجمّعة',
      specs: [
        { label: 'المقاعد المشمولة', value: '4 طاولات بلوط + 8 كراسي جلدية' },
        { label: 'لوازم السفري', value: '1,000 كوب كرافت مزدوج الجدار (8/12 أونصة)' },
        { label: 'المعيار التجاري', value: 'معتمد للضيافة EN-16139' },
      ],
    },
    fr: {
      name: 'Pack Mobilier Bistrot Chêne Massif, Chaises Cuir & 1 000 Gobelets',
      description:
        'Pack clé en main pour café : 4 tables en chêne massif à pied acier, 8 chaises en cuir selle et 1 000 gobelets kraft double paroi avec couvercles.',
      shippingSummary: 'Palette protégée par couvertures ou conteneur consolidé',
      specs: [
        { label: 'Mobilier inclus', value: '4 Tables Chêne + 8 Chaises Cuir' },
        { label: 'Gobelets à emporter', value: '1 000 Gobelets Kraft Double Paroi (8oz/12oz)' },
        { label: 'Norme commerciale', value: 'Certifié Hôtellerie EN-16139' },
      ],
    },
    es: {
      name: 'Paquete Mobiliario Roble Macizo, Sillas de Cuero y 1.000 Vasos',
      description:
        'Paquete llave en mano para cafetería: 4 mesas de roble blanco macizo, 8 sillas tapizadas en cuero y 1.000 vasos kraft de doble pared con tapa.',
      shippingSummary: 'Palé protegido o carga consolidada en contenedor',
      specs: [
        { label: 'Asientos incluidos', value: '4 Mesas de Roble + 8 Sillas de Cuero' },
        { label: 'Suministro takeaway', value: '1.000 Vasos Kraft Doble Pared (8oz/12oz)' },
        { label: 'Grado comercial', value: 'Certificado Hostelería EN-16139' },
      ],
    },
    de: {
      name: 'Massiveiche Café-Tische, Lederstühle & 1.000 To-Go-Becher Paket',
      description:
        'Komplettpaket für Cafés: 4 massive Weißeichen-Bistrotische mit Stahlfuß, 8 Sattelleder-Stühle und 1.000 doppelwandige Kraftbecher inkl. Deckel.',
      shippingSummary: 'Schutzverpackte Speditionspalette oder Containerladung',
      specs: [
        { label: 'Enthaltene Möbel', value: '4 Eichentische + 8 Sattelleder-Stühle' },
        { label: 'To-Go-Vorrat', value: '1.000 Doppelwand-Kraftbecher (8oz/12oz)' },
        { label: 'Gewerbenorm', value: 'EN-16139 Gastronomie-zertifiziert' },
      ],
    },
  },
  'hc-titanium-burr-rotary-pump-overhaul': {
    ar: {
      name: 'طقم تجديد شامل: تروس تيتانيوم 64 مم ومضخة دورانية نحاسية وصنابير',
      description:
        'طقم صيانة فنية ثقيل يجمع بين تروس مسطحة مطلية بالتيتانيوم 64 مم ومضخة مياه نحاسية خالية من الرصاص وجوانات سيليكون ومصفاة دش.',
      shippingSummary: 'شحن سريع خلال 24 ساعة لفنيي صيانة المقاهي',
      specs: [
        { label: 'طلاء التروس', value: 'نيتريد التيتانيوم TiN (عمر 2,500 كجم)' },
        { label: 'جسم المضخة', value: 'مضخة دورانية نحاس NSF 200 لتر/ساعة' },
        { label: 'المحتويات', value: 'زوج تروس، مضخة دورانية، 4 جوانات، مصفاة، صنابير' },
      ],
    },
    fr: {
      name: 'Kit Révision Complète : Meules Titane 64mm, Pompe Rotative & Becs',
      description:
        'Kit technicien complet réunissant des meules plates CNC revêtues titane 64 mm, une pompe rotative laiton sans plomb, joints silicone et douchette.',
      shippingSummary: 'Expédition express 24h pour techniciens café',
      specs: [
        { label: 'Revêtement meules', value: 'Nitrure de Titane TiN (2 500 kg)' },
        { label: 'Corps de pompe', value: 'Laiton NSF rotatif 200 L/h' },
        { label: 'Inclus', value: 'Paire de meules, Pompe, 4 Joints, Douchette, Becs' },
      ],
    },
    es: {
      name: 'Kit Revisión Completa: Muelas Titanio 64mm, Bomba Rotativa y Boquillas',
      description:
        'Kit técnico de servicio pesado que combina muelas planas CNC recubiertas de titanio de 64 mm, bomba rotativa de latón sin plomo, juntas y ducha.',
      shippingSummary: 'Despacho exprés 24h para técnicos de cafeterías',
      specs: [
        { label: 'Recubrimiento', value: 'Nitruro de Titanio TiN (vida útil 2.500 kg)' },
        { label: 'Cuerpo de bomba', value: 'Latón NSF rotativo 200 L/h' },
        { label: 'Incluye', value: 'Par de muelas, Bomba, 4 Juntas, Ducha, Salidas' },
      ],
    },
    de: {
      name: '64mm Titan-Mahlscheiben, Messing-Rotationspumpe & Auslauf Überholkit',
      description:
        'Profi-Wartungssatz aus CNC-gefrästen 64mm Titan-Flachmahlscheiben, bleifreier Messing-Rotationspumpe, Silikondichtungen und Duschsieb.',
      shippingSummary: '24h Expressversand für Servicetechniker',
      specs: [
        { label: 'Beschichtung', value: 'TiN Titannitrid (2.500 kg Laufleistung)' },
        { label: 'Pumpengehäuse', value: 'NSF Messing-Rotationspumpe 200 L/h' },
        { label: 'Inhalt', value: 'Mahlscheibenpaar, Pumpe, 4x Dichtungen, Sieb, Ausläufe' },
      ],
    },
  },
  'hc-heritage-single-origin-tin-collection': {
    ar: {
      name: 'مجموعة علب التراث الفاخرة أحادية المنشأ (إثيوبيا، اليمن وكينيا)',
      description:
        'ثلاث علب معدنية فاخرة معبأة بحبوب أرابيكا 100% من مزارع عالية الارتفاع في كينيا واليمن وإثيوبيا، مثالية لفنادق البوتيك والهدايا.',
      shippingSummary: 'علب معدنية مطلية جاهزة للهدايا مع شحن دولي',
      specs: [
        { label: 'المناشئ المتضمنة', value: 'كينيا نييري، اليمن حراز، إثيوبيا سيداما' },
        { label: 'الوزن الصافي', value: '3 × 250 جم علب معدنية محكمة' },
        { label: 'أسلوب التحميص', value: 'تحميص بطيء فاتح-متوسط عنبري' },
      ],
    },
    fr: {
      name: 'Coffret Collection Grands Crus (Éthiopie, Yémen & Kenya)',
      description:
        'Boîtes métal de collection renfermant des micro-lots 100% Arabica de haute altitude du Kenya, du Yémen et d’Éthiopie pour hôtels et cadeaux.',
      shippingSummary: 'Boîtes laquées prêtes à offrir expédiées dans le monde entier',
      specs: [
        { label: 'Origines incluses', value: 'Kenya Nyeri, Yémen Haraz, Éthiopie Sidama' },
        { label: 'Poids net', value: '3 x 250g Boîtes métal scellées' },
        { label: 'Torréfaction', value: 'Lente claire-moyenne ambrée' },
      ],
    },
    es: {
      name: 'Colección de Latas Grand Cru Origen Único (Etiopía, Yemen y Kenia)',
      description:
        'Latas metálicas de colección con microlotes 100% Arábica de gran altitud de Kenia, Yemen y Etiopía, ideales para hoteles boutique y regalo.',
      shippingSummary: 'Latas lacadas listas para regalo con envío mundial',
      specs: [
        { label: 'Orígenes incluidos', value: 'Kenia Nyeri, Yemen Haraz, Etiopía Sidama' },
        { label: 'Peso neto', value: '3 x 250g Latas metálicas selladas' },
        { label: 'Estilo de tueste', value: 'Tueste lento ámbar ligero-medio' },
      ],
    },
    de: {
      name: 'Grand Cru Heritage Single-Origin Dosen-Set (Äthiopien, Jemen & Kenia)',
      description:
        'Kuratierte Sammlerdosen mit 100% Arabica-Mikrolots aus Hochlagen in Kenia, Jemen und Äthiopien für Boutique-Hotels und Präsente.',
      shippingSummary: 'Geschenkfertig lackierte Metalldosen weltweit lieferbar',
      specs: [
        { label: 'Enthaltene Herkünfte', value: 'Kenia Nyeri, Jemen Haraz, Äthiopien Sidama' },
        { label: 'Nettogewicht', value: '3 x 250g versiegelte Metalldosen' },
        { label: 'Röststil', value: 'Langsame hell-mittlere Bernsteinröstung' },
      ],
    },
  },
  'hc-anatolian-copper-turkish-coffee-set': {
    ar: {
      name: 'قهوة تركية مطحونة فائقة النعومة من الأناضول مع طقم فنجان نحاسي مطروق',
      description:
        'قهوة أرابيكا مطحونة بالحجر بدرجة فائقة النعومة لتحضير الركوة، مرفقة بحامل فنجان نحاسي منقوش يدوياً وغطاء مقبب وفنجان بورسلين.',
      shippingSummary: 'صندوق هدايا تصديري مبطن؛ يُشحن خلال 48 ساعة',
      specs: [
        { label: 'درجة الطحن', value: 'طحن تركي فائق النعومة (75 ميكرون)' },
        { label: 'طقم الفنجان', value: 'حامل نحاسي مطروق يدوياً + فنجان بورسلين' },
        { label: 'وزن القهوة', value: 'علبة مفرغة من الهواء 250 جم' },
      ],
    },
    fr: {
      name: 'Café Turc Moulu Extra-Fin d’Anatolie & Tasse en Cuivre Martelé',
      description:
        'Arabica moulu sur pierre d’une finesse extrême pour Cezve/Ibrik, accompagné d’un porte-tasse en cuivre ciselé main avec couvercle et finjan en porcelaine.',
      shippingSummary: 'Coffret d’exportation capitonné ; expédié sous 48h',
      specs: [
        { label: 'Mouture', value: 'Ultra-fine type farine turque (75 microns)' },
        { label: 'Service', value: 'Porte-tasse cuivre martelé + Finjan porcelaine' },
        { label: 'Poids café', value: 'Boîte sous vide 250g' },
      ],
    },
    es: {
      name: 'Café Turco Molido Extrafino de Anatolia y Set de Taza en Cobre',
      description:
        'Arábica molido a la piedra extrafino para Cezve/Ibrik tradicional, acompañado de soporte en cobre martillado a mano con tapa e inserto de porcelana.',
      shippingSummary: 'Caja de regalo acolchada para exportación; envío en 48h',
      specs: [
        { label: 'Granulometría', value: 'Harina turca ultrafina (75 micras)' },
        { label: 'Juego de taza', value: 'Soporte de cobre martillado + Finjan porcelana' },
        { label: 'Peso del café', value: 'Lata sellada al vacío de 250g' },
      ],
    },
    de: {
      name: 'Anatolischer Feinstgemahlener Mokka & Gehämmertes Kupfer-Tassenset',
      description:
        'Auf Stein staubfein gemahlener Arabica für Cezve/Ibrik, begleitet von einem handgravierten Kupfer-Zarf mit Haubendeckel und Porzellan-Finjan.',
      shippingSummary: 'Gepolsterte Export-Geschenkbox; Versand in 48h',
      specs: [
        { label: 'Mahlgrad', value: 'Ultrafeine türkische Mehlmahlung (75 Mikron)' },
        { label: 'Tassenset', value: 'Handgehämmertes Kupfer-Zarf + Porzellan-Finjan' },
        { label: 'Kaffeegewicht', value: '250g Vakuum-Dose' },
      ],
    },
  },
  'hc-colombia-huila-supremo-macro-1kg': {
    ar: {
      name: 'حبوب قهوة كولومبيا ويلا سوبريمو أرابيكا مغسولة 1 كجم',
      description:
        'حبوب كاتورا مغسولة مقاس 18 سوبريمو محمصة بدرجة متوسطة. توازن بين كراميل البانيلا وحموضة التفاح الأحمر وقوام شوكولاتة الحليب.',
      shippingSummary: 'أكياس بصمام تفريغ أحادي الاتجاه؛ تحميص أسبوعي',
      specs: [
        { label: 'المنطقة', value: 'بيتاليتو، ويلا (1,750 متر)' },
        { label: 'السلالة', value: 'كاتورا وكاستيو' },
        { label: 'المعالجة', value: 'مغسولة بالكامل، تجفيف شمسي' },
      ],
    },
    fr: {
      name: 'Colombie Huila Supremo Arabica Lavé Grains 1kg',
      description:
        'Grains Caturra lavés crible 18 Supremo à torréfaction médium. Équilibre de caramel panela, pomme rouge et corps velouté chocolat au lait.',
      shippingSummary: 'Sachets à valve unidirectionnelle ; torréfié chaque semaine',
      specs: [
        { label: 'Région', value: 'Pitalito, Huila (1 750 m)' },
        { label: 'Variété', value: 'Caturra & Castillo' },
        { label: 'Procédé', value: 'Entièrement lavé, séché sur patio' },
      ],
    },
    es: {
      name: 'Colombia Huila Supremo Arábica Lavado Grano Entero 1kg',
      description:
        'Granos Caturra lavados malla 18 Supremo de tueste medio. Dulzor de panela, acidez de manzana roja y cuerpo suave a chocolate con leche.',
      shippingSummary: 'Bolsas con válvula unidireccional; tostado semanal',
      specs: [
        { label: 'Región', value: 'Pitalito, Huila (1.750 m)' },
        { label: 'Varietal', value: 'Caturra y Castillo' },
        { label: 'Proceso', value: 'Totalmente lavado en patio' },
      ],
    },
    de: {
      name: 'Kolumbien Huila Supremo Gewaschener Arabica 1kg Bohne',
      description:
        'Screen 18 Supremo Caturra Bohnen auf mittlere Stadt-Röstung entwickelt. Ausgewogene Panela-Karamellsüße, roter Apfel und Vollmilchschokolade.',
      shippingSummary: 'Aromaventilbeutel; wöchentlich frisch geröstet',
      specs: [
        { label: 'Region', value: 'Pitalito, Huila (1.750 m)' },
        { label: 'Varietät', value: 'Caturra & Castillo' },
        { label: 'Aufbereitung', value: 'Vollständig gewaschen, sonnengetrocknet' },
      ],
    },
  },
  'hc-kimbo-napoletano-dark-espresso-1kg': {
    ar: {
      name: 'كيمبو إسبريسو نابوليتانو إنتنسو حبوب كاملة 1 كجم',
      description:
        'خلطة نابولي التقليدية ذات التحميص الداكن التي تمزج أرابيكا البرازيل الحلوة مع روبوستا آسيا الكثيفة لكريما غنية ومرارة كاكاو داكنة.',
      shippingSummary: 'متوفرة في أكياس 1 كجم أو صناديق ضيافة 6 كجم',
      specs: [
        { label: 'نسبة الخلط', value: '40% أرابيكا / 60% روبوستا مغسولة' },
        { label: 'طابع التحميص', value: 'تحميص نابولي داكن' },
        { label: 'الحدة', value: '11 / 13' },
      ],
    },
    fr: {
      name: 'Kimbo Espresso Napoletano Intenso Grains 1kg',
      description:
        'Assemblage napolitain traditionnel à torréfaction foncée alliant Arabica brésilien doux et Robusta d’Asie pour une crema dense et un cacao intense.',
      shippingSummary: 'Disponible en paquets d’1 kg ou cartons HoReCa de 6 kg',
      specs: [
        { label: 'Composition', value: '40% Arabica / 60% Robusta lavé' },
        { label: 'Torréfaction', value: 'Foncée napolitaine' },
        { label: 'Intensité', value: '11 / 13' },
      ],
    },
    es: {
      name: 'Kimbo Espresso Napoletano Intenso Grano Entero 1kg',
      description:
        'Mezcla tradicional napolitana de tueste oscuro que une Arábica brasileño con Robusta asiático para una crema densa y notas intensas de cacao.',
      shippingSummary: 'Disponible en bolsas de 1 kg o cajas HoReCa de 6 kg',
      specs: [
        { label: 'Proporción', value: '40% Arábica / 60% Robusta lavado' },
        { label: 'Perfil de tueste', value: 'Tueste Oscuro Napolitano' },
        { label: 'Intensidad', value: '11 / 13' },
      ],
    },
    de: {
      name: 'Kimbo Espresso Napoletano Intenso Ganze Bohne 1kg',
      description:
        'Traditionelle dunkel geröstete Neapel-Mischung aus süßem Brasil-Arabica und kräftigem asiatischem Robusta für dichte Haselnuss-Crema.',
      shippingSummary: 'Als 1kg-Beutel oder 6kg HoReCa-Karton erhältlich',
      specs: [
        { label: 'Mischungsverhältnis', value: '40% Arabica / 60% gewaschener Robusta' },
        { label: 'Röstprofil', value: 'Dunkle neapolitanische Röstung' },
        { label: 'Intensität', value: '11 / 13' },
      ],
    },
  },
  'hc-cold-brew-nitro-concentrate-1l': {
    ar: {
      name: 'مركز قهوة كولد برو منقوعة ببطء 18 ساعة (زجاجة باريستا 1 لتر)',
      description:
        'مركز قهوة كولد برو بنعومة فائقة وتخفيف 1:4 منقوع 18 ساعة في مياه مفلترة ثلاثياً. يُمزج فوراً مع الماء البارد أو التونيك أو حليب الشوفان.',
      shippingSummary: 'زجاجة معقمة ثابتة على الرف؛ تُبرد بعد الفتح',
      specs: [
        { label: 'نسبة التركيز', value: '1:4 (يُنتج 5 لترات قهوة مثلجة)' },
        { label: 'المكونات', value: '100% أرابيكا مختصة ومياه مفلترة' },
        { label: 'السكر المضاف', value: '0 جم (غير محلى)' },
      ],
    },
    fr: {
      name: 'Concentré Cold Brew Infusé 18 Heures (Bouteille Barista 1L)',
      description:
        'Concentré cold brew ultra-doux dilution 1:4 infusé 18 heures dans une eau triple filtrée. Mélangez instantanément avec eau fraîche, tonic ou lait d’avoine.',
      shippingSummary: 'Bouteille aseptique stable ; réfrigérer après ouverture',
      specs: [
        { label: 'Taux de dilution', value: '1:4 (Donne 5 litres de café glacé)' },
        { label: 'Ingrédients', value: '100% Arabica de spécialité & Eau filtrée' },
        { label: 'Sucre ajouté', value: '0g (Non sucré)' },
      ],
    },
    es: {
      name: 'Concentrado de Café Cold Brew Macerado 18 Horas (Botella 1L)',
      description:
        'Concentrado cold brew ultrasuave dilución 1:4 macerado 18 horas en agua triplemente filtrada. Ideal con agua fría, tónica o leche de avena.',
      shippingSummary: 'Botella aséptica estable; refrigerar tras abrir',
      specs: [
        { label: 'Proporción de dilución', value: '1:4 (Rinde 5 litros de café frío)' },
        { label: 'Ingredientes', value: '100% Arábica de especialidad y agua filtrada' },
        { label: 'Azúcar añadido', value: '0g (Sin endulzar)' },
      ],
    },
    de: {
      name: '18-Stunden Cold Brew Kaffeekonzentrat (1L Barista-Flasche)',
      description:
        'Besonders mildes Cold-Brew-Konzentrat (1:4), 18 Stunden kalt extrahiert. Sofort mischbar mit kaltem Wasser, Tonic oder Hafermilch.',
      shippingSummary: 'Aseptische Flasche; nach Anbruch kühl lagern',
      specs: [
        { label: 'Verdünnungsverhältnis', value: '1:4 (Ergibt 5 Liter Eiskaffee)' },
        { label: 'Zutaten', value: '100% Spezialitäten-Arabica & gefiltertes Wasser' },
        { label: 'Zuckerzusatz', value: '0g (Ungesüßt)' },
      ],
    },
  },
  'hc-kyoto-ceremonial-matcha-tea-tin': {
    ar: {
      name: 'مجموعة ماتشا كيوتو أوجي الاحتفالية وشاي الأوراق الكاملة الحرفي',
      description:
        'ماتشا خضراء احتفالية من القطاف الأول مطحونة بالحجر في أوجي كيوتو مع خفاقة خيزران تقليدية وشاي مقاهي عطري لتحضير الماتشا لاتيه الساخن والمثلج.',
      shippingSummary: 'عبوات محكمة محمية من الأشعة فوق البنفسجية؛ شحن عالمي خلال 48 ساعة',
      specs: [
        { label: 'صنف الشاي', value: '100% ماتشا تينشا قطفة أولى احتفالية + شاي أوراق كاملة' },
        { label: 'الخفاقة المرفقة', value: 'خفاقة خيزران تشاسن يدوية بـ 80 شعيبة' },
        { label: 'الاستخدامات', value: 'ماتشا لاتيه مثلج بالشوفان، أوسوتشا تقليدي، خدمة المقاهي' },
      ],
    },
    fr: {
      name: 'Coffret Matcha Cérémonial Uji Kyoto & Thés Artisanaux en Feuilles',
      description:
        'Matcha vert cérémonial de première récolte moulu sur pierre à Uji Kyoto, accompagné d’un fouet en bambou chasen et de thés parfumés pour lattes chauds et glacés.',
      shippingSummary: 'Boîtes opaques anti-UV ; expédition mondiale sous 48h',
      specs: [
        { label: 'Cultivar de Thé', value: '100% Matcha Cérémonial Tencha Première Récolte + Thé en Feuilles' },
        { label: 'Fouet Inclus', value: 'Fouet Chasen en Bambou à 80 Brins Taillés à la Main' },
        { label: 'Applications', value: 'Matcha Latte Glacé Avoine, Usucha Traditionnel, Service Café' },
      ],
    },
    es: {
      name: 'Colección Matcha Ceremonial Uji Kioto y Té Artesanal en Hoja Suelta',
      description:
        'Matcha verde ceremonial de primera cosecha molido a la piedra en Uji Kioto con batidor artesanal de bambú chasen y té aromático para matcha lattes fríos y calientes.',
      shippingSummary: 'Latas herméticas con protección UV; envío mundial en 48h',
      specs: [
        { label: 'Cultivar de Té', value: '100% Matcha Ceremonial Tencha de Primera Cosecha + Té en Hoja' },
        { label: 'Batidor Incluido', value: 'Batidor Chasen de Bambú Artesanal de 80 Púas' },
        { label: 'Aplicaciones', value: 'Matcha Latte Helado con Avena, Usucha Tradicional, Servicio Café' },
      ],
    },
    de: {
      name: 'Uji Kyoto Zeremonien-Matcha & Handwerkliche Lose-Blatt-Tee Kollektion',
      description:
        'Steingemahlener Uji-Kyoto-Zeremonien-Matcha der ersten Ernte kombiniert mit Bambus-Chasen-Besen und aromatischem Café-Blatttee für heiße und eisgekühlte Matcha-Lattes.',
      shippingSummary: 'UV-geschützte Zeremonien-Dosen; weltweiter Versand in 48h',
      specs: [
        { label: 'Teesorte', value: '100% First-Flush Tencha Zeremonien-Matcha + Lose-Blatt-Reserve' },
        { label: 'Besen Inklusive', value: 'Handgeschnitzter 80-Borsten-Bambus-Chasen' },
        { label: 'Anwendungen', value: 'Iced Oat Matcha Latte, Traditioneller Usucha, Café-Service' },
      ],
    },
  },
  'hc-caramel-vanilla-espresso-mocktail-kit': {
    ar: {
      name: 'طقم شراب الباريستا لموكتيل الكراميل وفانيلا مدغشقر والحمضيات (3 × 750 مل)',
      description:
        'ثلاثي شراب مقاهي فاخر خالٍ من الكحول بنسبة 100% يضم الكراميل المملح وفانيلا مدغشقر ومزيج الحمضيات النباتي المحمص لتحضير إسبريسو تونيك ومشروبات باردة مبتكرة.',
      shippingSummary: 'حزمة بار مع مضخات جرعات؛ شحن عالمي في صندوق مقوّى',
      specs: [
        { label: 'نسبة الكحول', value: '0.0% (تركيبة نباتية خالية تماماً من الكحول)' },
        { label: 'النكهات المشمولة', value: 'كراميل مملح، فانيلا مدغشقر، حمضيات نباتية بالكاكاو' },
        { label: 'السعة', value: '3 × 750 مل زجاجات مع مضخات معايرة دقيقة' },
      ],
    },
    fr: {
      name: 'Coffret Sirops Barista Mocktail Caramel, Vanille Madagascar & Agrumes (3 x 750ml)',
      description:
        'Trio de sirops de café haut de gamme 100% sans alcool associant caramel salé, gousse de vanille de Madagascar et agrumes botaniques pour espresso tonics et créations glacées.',
      shippingSummary: 'Pack bar avec pompes doseuses ; expédition internationale sécurisée',
      specs: [
        { label: 'Teneur en Alcool', value: '0,0% ABV (Formulation Botanique 100% Sans Alcool)' },
        { label: 'Saveurs Incluses', value: 'Caramel Salé, Vanille Madagascar, Agrumes & Cacao Botanique' },
        { label: 'Volume', value: '3 x 750 ml avec Pompes de Dosage de Précision' },
      ],
    },
    es: {
      name: 'Set de Siropes Barista Mocktail Caramelo, Vainilla Madagascar y Cítricos (3 x 750ml)',
      description:
        'Trío de siropes de lujo 100% sin alcohol con caramelo salado, vainilla de Madagascar y botánicos cítricos tostados para espresso tonics y bebidas frías de autor.',
      shippingSummary: 'Pack barra con bombas dosificadoras; envío mundial reforzado',
      specs: [
        { label: 'Contenido Alcohólico', value: '0,0% ABV (Fórmula Botánica 100% Sin Alcohol)' },
        { label: 'Sabores Incluidos', value: 'Caramelo Salado, Vainilla Madagascar, Cítrico Botánico y Cacao' },
        { label: 'Volumen', value: '3 x 750 ml con Bombas Dosificadoras de Precisión' },
      ],
    },
    de: {
      name: 'Barista Karamell, Madagaskar-Vanille & Espresso-Zitrus Mocktail-Sirup-Set (3 x 750ml)',
      description:
        '100% alkoholfreies Premium-Sirup-Trio mit gesalzenem Karamell, Madagaskar-Vanilleschote und gerösteter Zitrus-Botanik für alkoholfreie Espresso-Tonics und Signature-Drinks.',
      shippingSummary: 'Bar-Pack mit Dosierpumpen; weltweiter Versand im Sicherheitskarton',
      specs: [
        { label: 'Alkoholgehalt', value: '0,0% ABV (100% Alkoholfreie Botanik-Rezeptur)' },
        { label: 'Enthaltene Sorten', value: 'Gesalzenes Karamell, Madagaskar-Vanille, Zitrus-Kakao' },
        { label: 'Volumen', value: '3 x 750ml Flaschen inkl. Präzisions-Dosierpumpen' },
      ],
    },
  },
  'hc-cold-brew-matcha-cafe-bar-reserve': {
    ar: {
      name: 'مجموعة بار المقهى الفاخرة: كولد برو بالتنقيط البطيء وتونيك الإسبريسو وماتشا أوجي',
      description:
        'باقة مشروبات مقاهي خالية من الكحول بنسبة 100% تجمع بين مركز الكولد برو المقطر ببطء ومستخلص إكليل الجبل والحمضيات وعبوات ماتشا أوجي المثلجة.',
      shippingSummary: 'شحن عالمي مستقر الجودة خلال 48 ساعة',
      specs: [
        { label: 'التركيبة', value: 'طقم بار مقهى خالٍ من الكحول 100%' },
        { label: 'عدد الحصص', value: 'حوالي 45 مشروب مقهى مميز' },
        { label: 'أفضل تقديم', value: 'مياه التونيك، إسبريسو فوار، حليب نباتي' },
      ],
    },
    fr: {
      name: 'Coffret Bar Café Signature : Réserve Cold-Brew, Espresso Tonic & Matcha Uji',
      description:
        'Ensemble boissons signature de café 100% sans alcool réunissant concentré cold brew infusé lentement, élixir botanique romarin-agrumes et matcha d’Uji glacé.',
      shippingSummary: 'Expédition internationale longue conservation sous 48h',
      specs: [
        { label: 'Formulation', value: 'Kit Bar Café 100% Sans Alcool' },
        { label: 'Portions', value: 'Env. 45 Boissons Signature de Café' },
        { label: 'Accord Idéal', value: 'Eau Tonique, Espresso Pétillant, Lait Végétal' },
      ],
    },
    es: {
      name: 'Reserva Bar Café de Autor: Cold-Brew Lento, Espresso Tonic y Matcha Uji',
      description:
        'Lote de bebidas de cafetería 100% sin alcohol con concentrado cold brew de goteo lento, mezclador botánico de romero-cítricos y latas de matcha Uji helado.',
      shippingSummary: 'Envío mundial estable en 48 horas',
      specs: [
        { label: 'Formulación', value: 'Kit Bar de Cafetería 100% Sin Alcohol' },
        { label: 'Porciones', value: 'Aprox. 45 Bebidas de Autor' },
        { label: 'Maridaje Ideal', value: 'Agua Tónica, Espresso con Gas, Bebida Vegetal' },
      ],
    },
    de: {
      name: 'Signature Cold-Brew Reserve, Sparkling Espresso Tonic & Uji Matcha Bar-Set',
      description:
        '100% alkoholfreies Café-Signature-Paket mit langsam extrahiertem Single-Origin Cold-Brew-Konzentrat, Rosmarin-Zitrus-Botanikmixer und Uji-Matcha-Dosen.',
      shippingSummary: 'Weltweiter Versand binnen 48h bei Raumtemperatur stabil',
      specs: [
        { label: 'Rezeptur', value: '100% Alkoholfreies Café-Bar-Set' },
        { label: 'Portionen', value: 'Ca. 45 Signature Café-Drinks' },
        { label: 'Empfohlene Kombination', value: 'Tonic Water, Sparkling Espresso, Pflanzendrink' },
      ],
    },
  },
  'hc-pistachio-almond-cinnamon-syrup-trio': {
    ar: {
      name: 'ثلاثي نكهات الباريستا: الفستق واللوز المحمص والقرفة (3 × 750 مل)',
      description:
        'مجموعة نكهات لاتيه الحلويات المختصة المصنوعة من معجون الفستق الصقلي وخلاصة اللوز المحمص ومستحلب قرفة سيلان لقوائم المقاهي المميزة.',
      shippingSummary: 'شحن متعدد العبوات محمي بلب الورق المقولب',
      specs: [
        { label: 'النكهات', value: 'كريمة الفستق، اللوز المحمص، القرفة المتبلة' },
        { label: 'سعة الزجاجات', value: '3 × 750 مل زجاجات' },
        { label: 'التوافق', value: 'لاتيه ساخن، فرابيه مثلج، حليب مبخر' },
      ],
    },
    fr: {
      name: 'Trio Base Latte Barista Pistache, Amande Grillée & Cannelle (3 x 750ml)',
      description:
        'Collection d’arômes pâtissiers pour lattes de spécialité à base de pâte de pistache sicilienne, extrait d’amande grillée et cannelle de Ceylan.',
      shippingSummary: 'Emballage moulé sécurisé spécial bouteilles en verre',
      specs: [
        { label: 'Saveurs', value: 'Crème de Pistache, Amande Grillée, Cannelle' },
        { label: 'Format', value: '3 x 750 ml en verre' },
        { label: 'Compatibilité', value: 'Lattes chauds, Frappés glacés, Lait vapeur' },
      ],
    },
    es: {
      name: 'Trío de Bases Barista Pistacho, Almendra Tostada y Canela (3 x 750ml)',
      description:
        'Colección de saborizantes gourmet elaborados con pasta de pistacho siciliano, almendra tostada y canela de Ceilán para cartas de cafetería.',
      shippingSummary: 'Envío en bandeja protectora para botellas de vidrio',
      specs: [
        { label: 'Sabores', value: 'Crema de Pistacho, Almendra Tostada, Canela' },
        { label: 'Volumen', value: '3 botellas de vidrio x 750 ml' },
        { label: 'Compatibilidad', value: 'Lattes calientes, Frappés, Leche vaporizada' },
      ],
    },
    de: {
      name: 'Barista Pistazien-, Röst-Mandel- & Zimt-Latte-Basis Trio (3 x 750ml)',
      description:
        'Dessert-Latte-Aromenset mit sizilianischer Pistazienpaste, geröstetem Mandelextrakt und Ceylon-Zimtemulsion für kreative Café-Menüs.',
      shippingSummary: 'Bruchsichere Formfaser-Multipack-Verpackung',
      specs: [
        { label: 'Geschmacksrichtungen', value: 'Pistaziencreme, Geröstete Mandel, Zimt' },
        { label: 'Flaschengröße', value: '3 x 750ml Glasflaschen' },
        { label: 'Eignung', value: 'Heiße Lattes, Eis-Frappés, Dampfmilch' },
      ],
    },
  },
  'hc-belgian-mocha-cocoa-ganache-mix': {
    ar: {
      name: 'مسحوق كاكاو داكن وغناش إسبريسو للموكا الفاخرة 1 كجم',
      description:
        'كاكاو هولندي داكن بنسبة 22/24% ممزوج ببلورات إسبريسو مطحونة بدقة لتحضير موكا ساخنة حريرية وشوكولاتة فيينا المذابة.',
      shippingSummary: 'كيس رقائق حاجز للرطوبة؛ يشحن خلال 24 ساعة',
      specs: [
        { label: 'نسبة دهون الكاكاو', value: '22-24% كاكاو داكن أحادي المنشأ' },
        { label: 'إضافة القهوة', value: '8% أرابيكا محمصة مطحونة بدقة' },
        { label: 'الحصص', value: 'حوالي 50 كوب موكا لكل 1 كجم' },
      ],
    },
    fr: {
      name: 'Poudre Cacao Noir & Ganache Expresso pour Moka 1kg',
      description:
        'Cacao noir hollandais 22/24% associé à des micro-cristaux d’expresso pour des mokas veloutés, chocolats viennois et saupoudrage.',
      shippingSummary: 'Sachet barrière anti-humidité ; expédié sous 24h',
      specs: [
        { label: 'Beurre de cacao', value: '22-24% Cacao noir d’origine unique' },
        { label: 'Infusion café', value: '8% Arabica torréfié micromoulu' },
        { label: 'Rendement', value: 'Env. 50 boissons moka par kg' },
      ],
    },
    es: {
      name: 'Mezcla Artesanal Cacao Oscuro y Ganache Espresso para Mocha 1kg',
      description:
        'Cacao holandés 22/24% mezclado con cristales de espresso micromolidos para mochas sedosos, chocolate vienés y repostería.',
      shippingSummary: 'Bolsa metalizada antihumedad; envío en 24h',
      specs: [
        { label: 'Contenido graso cacao', value: '22-24% Cacao oscuro de origen único' },
        { label: 'Infusión de café', value: '8% Arábica tostado micromolido' },
        { label: 'Porciones', value: 'Aprox. 50 bebidas mocha por 1kg' },
      ],
    },
    de: {
      name: 'Dunkles Kakao- & Espresso-Ganache Mocha-Pulver 1kg',
      description:
        '22/24% dunkler Kakao gemischt mit feinstgemahlenen Espressokristallen für samtigen heißen Mocha, Wiener Trinkschokolade und Dessert-Topping.',
      shippingSummary: 'Feuchtigkeitsdichter Folienbeutel; Versand in 24h',
      specs: [
        { label: 'Kakaofettgehalt', value: '22-24% Single-Origin dunkler Kakao' },
        { label: 'Kaffeeanteil', value: '8% mikrofein gemahlener Arabica' },
        { label: 'Portionen', value: 'Ca. 50 Mocha-Getränke pro 1kg' },
      ],
    },
  },
  'hc-oat-barista-milk-alternative-case': {
    ar: {
      name: 'صندوق حليب الشوفان واللوز النباتي لرغوة الباريستا (12 × 1 لتر)',
      description:
        'حليب نباتي مخصص للباريستا مستقر تحت التبخير، مصمم لتكوين رغوة ميكروفوم لامعة لفن اللاتيه دون انفصال في الإسبريسو.',
      shippingSummary: 'كرتون Tetra Pak محيطي؛ صلاحية 9 أشهر',
      specs: [
        { label: 'تنسيق الصندوق', value: '12 × 1 لتر عبوات قابلة لإعادة الغلق' },
        { label: 'ثبات الرغوة', value: 'يتبخر بنعومة حتى 68 درجة مئوية' },
        { label: 'النظام الغذائي', value: 'خالٍ من الألبان، نباتي صرف، خالٍ من الصويا' },
      ],
    },
    fr: {
      name: 'Carton Lait Végétal Barista Avoine & Amande Micro-Mousse (12 x 1L)',
      description:
        'Boisson végétale barista stable à la vapeur, formulée pour une micro-mousse brillante de latte art sans déphasage avec l’expresso.',
      shippingSummary: 'Carton Tetra Pak ambiant ; conservation 9 mois',
      specs: [
        { label: 'Format carton', value: '12 briques refermables de 1 litre' },
        { label: 'Tenue de mousse', value: 'Texturation fluide jusqu’à 68°C' },
        { label: 'Profil nutritionnel', value: 'Sans lactose, Végan, Sans soja' },
      ],
    },
    es: {
      name: 'Caja Leche Vegetal Barista de Avena y Almendra (12 x 1L)',
      description:
        'Bebida vegetal para barista estable al vaporizador, formulada para lograr microespuma brillante para arte latte sin cortarse en el espresso.',
      shippingSummary: 'Caja maestra Tetra Pak ambiente; 9 meses de vida útil',
      specs: [
        { label: 'Formato', value: '12 briks resellables de 1 litro' },
        { label: 'Estabilidad de espuma', value: 'Vaporiza limpio hasta 68°C' },
        { label: 'Perfil dietético', value: 'Sin lácteos, Vegano, Sin soja' },
      ],
    },
    de: {
      name: 'Barista Hafer- & Mandel-Pflanzendrink Karton (12 x 1L)',
      description:
        'Aufschäumstabile pflanzliche Barista-Milchalternative für glänzenden Latte-Art-Mikroschaum ohne Ausflocken bei säurebetontem Espresso.',
      shippingSummary: 'Ungekühlter Tetra Pak Umkarton; 9 Monate haltbar',
      specs: [
        { label: 'Kartonformat', value: '12 x 1 Liter wiederverschließbar' },
        { label: 'Schaumstabilität', value: 'Stabil aufschäumbar bis 68°C' },
        { label: 'Ernährungsprofil', value: 'Milchfrei, Vegan, Sojafrei' },
      ],
    },
  },
  'hc-intensity-10-14-roasted-trio-3kg': {
    ar: {
      name: 'صندوق حبوب التحميص العالي الكريما للآلات الأوتوماتيكية حدة 10 و14 (3 × 1 كجم)',
      description:
        'خلطات إسبريسو جافة التحميص قليلة القشور معايرة خصيصاً لآلات الفيندنج والآلات الأوتوماتيكية في المكاتب مع كريما كثيفة.',
      shippingSummary: 'كرتون رئيسي جاهز لتزويد المكاتب والضيافة',
      specs: [
        { label: 'الخلطات المشمولة', value: '1× حدة 10 + 2× حدة 14 (1 كجم لكل عبوة)' },
        { label: 'النسبة', value: '60% روبوستا / 40% أرابيكا وزوج معكوس' },
        { label: 'حماية الآلات', value: 'سطح جاف متوازن الزيوت لتروس الآلات الأوتوماتيكية' },
      ],
    },
    fr: {
      name: 'Carton Grains Haute Crema Super-Automatique Intensité 10 & 14 (3 x 1kg)',
      description:
        'Assemblages expresso secs calibrés pour les machines automatiques à grains et distributeurs de bureau. Offre une crema épaisse et des notes de noix caramélisées.',
      shippingSummary: 'Carton prêt pour approvisionnement bureaux et hôtels',
      specs: [
        { label: 'Assemblages inclus', value: '1x Intensité 10 + 2x Intensité 14 (1kg)' },
        { label: 'Proportion', value: '60% Robusta / 40% Arabica & paire inverse' },
        { label: 'Sécurité machine', value: 'Grain sec faible en huiles pour broyeurs intégrés' },
      ],
    },
    es: {
      name: 'Caja Grano Alta Crema Superautomática Intensidad 10 y 14 (3 x 1kg)',
      description:
        'Mezclas espresso de tueste seco calibradas para máquinas superautomáticas y dispensadores de oficina. Aporta crema densa y notas de nuez.',
      shippingSummary: 'Caja maestra lista para oficinas y hostelería',
      specs: [
        { label: 'Mezclas incluidas', value: '1x Intensidad 10 + 2x Intensidad 14 (1kg)' },
        { label: 'Proporción', value: '60% Robusta / 40% Arábica y par inverso' },
        { label: 'Protección máquina', value: 'Superficie seca equilibrada para molinos automáticos' },
      ],
    },
    de: {
      name: 'Vollautomaten High-Crema Bohnenbox Intensität 10 & 14 (3 x 1kg)',
      description:
        'Trocken geröstete Espressomischungen speziell für Kaffeevollautomaten und Bürospender. Liefert dichte Crema und karamellisierte Nussnoten.',
      shippingSummary: 'Vorratskarton für Büro- und Gastronomiebedarf',
      specs: [
        { label: 'Enthaltene Röstungen', value: '1x Intensität 10 + 2x Intensität 14 (je 1kg)' },
        { label: 'Mischung', value: '60% Robusta / 40% Arabica & umgekehrt' },
        { label: 'Maschinenschutz', value: 'Ölarme trockene Bohnenoberfläche für Mahlwerke' },
      ],
    },
  },
  'hc-caffe-vergnano-cortado-ground-500g': {
    ar: {
      name: 'عُلبة كافيه فيرنيانو 1882 قهوة إسبريسو وكورتادو مطحونة ناعماً 500 جم',
      description:
        'إسبريسو من بيدمونت محمص ببطء ومطحون بدقة لإبريق الموكا وآلات الباريستا المنزلية بنواة شوكولاتة داكنة مثالية مع الحليب.',
      shippingSummary: 'عبوة معدنية محكمة الإغلاق؛ تشحن عالمياً',
      specs: [
        { label: 'درجة الطحن', value: 'ناعم للإسبريسو والموكا' },
        { label: 'طريقة التحميص', value: 'تحميص منفصل بالأسطوانة لكل منشأ' },
        { label: 'إيحاءات التذوق', value: 'بندق محمص، كاكاو، عسل' },
      ],
    },
    fr: {
      name: 'Boîte Caffè Vergnano 1882 Café Moulu Expresso & Cortado 500g',
      description:
        'Expresso piémontais torréfié lentement à mouture fine pour machine domestique et moka. Cœur cacao doux idéal pour le cortado.',
      shippingSummary: 'Boîte métal hermétique ; expédition mondiale',
      specs: [
        { label: 'Mouture', value: 'Fine Expresso & Cafetière Moka' },
        { label: 'Torréfaction', value: 'Séparée par origine au tambour' },
        { label: 'Notes de dégustation', value: 'Noisette grillée, Cacao, Miel' },
      ],
    },
    es: {
      name: 'Lata Caffè Vergnano 1882 Molido Fino Espresso y Cortado 500g',
      description:
        'Espresso piamontés de tueste lento molido fino para cafetera doméstica y Moka. Núcleo de chocolate oscuro ideal para cortar con leche.',
      shippingSummary: 'Envase metálico hermético; envío mundial',
      specs: [
        { label: 'Molienda', value: 'Fina Espresso y Moka Italiana' },
        { label: 'Tueste', value: 'Tostado lento por origen separado' },
        { label: 'Notas de cata', value: 'Avellana tostada, Cacao, Miel' },
      ],
    },
    de: {
      name: 'Caffè Vergnano 1882 Feiner Espresso & Cortado Gemahlen Dose 500g',
      description:
        'Langsam gerösteter Piemont-Espresso mit feiner Mahlung für Siebträger und Espressokanne. Süßer Schokokern ideal für Cortado.',
      shippingSummary: 'Luftdichte Metalldose; weltweiter Versand',
      specs: [
        { label: 'Mahlgrad', value: 'Fein für Espresso & Herdkanne' },
        { label: 'Röstverfahren', value: 'Sortenreine getrennte Trommelröstung' },
        { label: 'Geschmacksnoten', value: 'Geröstete Haselnuss, Kakao, Honig' },
      ],
    },
  },
  'hc-melitta-swiss-water-decaf-500g': {
    ar: {
      name: 'ميليتا ديكاف منزوعة الكافيين بالطريقة المائية السويسرية مطحونة 500 جم',
      description:
        'أرابيكا تشياباس المكسيكية منزوعة الكافيين بنسبة 99.9% دون مواد كيميائية، تحافظ على نضارة الحمضيات والبقان المحمص لقهوة المساء.',
      shippingSummary: 'تشحن خلال 24 ساعة في عبوات محكمة ضد الرطوبة',
      specs: [
        { label: 'نزع الكافيين', value: 'عملية المياه السويسرية الخالية من الكيماويات 100%' },
        { label: 'المنشأ', value: 'مرتفعات تشياباس، المكسيك' },
        { label: 'طريقة التحضير', value: 'فلتر بالتنقيط، كيمكس، أيروبرس' },
      ],
    },
    fr: {
      name: 'Melitta Décaféiné Swiss-Water Café Filtre Moulu 500g',
      description:
        'Arabica du Chiapas décaféiné à 99,9% sans solvants chimiques préservant une belle vivacité d’agrumes et de noix de pécan pour le filtre du soir.',
      shippingSummary: 'Expédition sous 24h en sachet barrière climat',
      specs: [
        { label: 'Décaféination', value: '100% Procédé à l’eau suisse sans chimie' },
        { label: 'Origine', value: 'Hauts plateaux du Chiapas, Mexique' },
        { label: 'Extraction', value: 'Cafetière filtre, Chemex, AeroPress' },
      ],
    },
    es: {
      name: 'Melitta Descafeinado Swiss-Water Tueste Medio Filtro 500g',
      description:
        'Arábica de Chiapas 99.9% libre de cafeína sin químicos que conserva cítricos suaves y nuez pecana tostada para filtro y vertido nocturno.',
      shippingSummary: 'Envío en 24h en empaque sellado',
      specs: [
        { label: 'Descafeinización', value: '100% Proceso Swiss Water sin químicos' },
        { label: 'Origen', value: 'Altos de Chiapas, México' },
        { label: 'Preparación', value: 'Filtro de goteo, Chemex, AeroPress' },
      ],
    },
    de: {
      name: 'Melitta Swiss-Water Entkoffeinierter Filterkaffee Gemahlen 500g',
      description:
        'Zu 99,9% chemiefrei entkoffeinierter Chiapas-Arabica mit klaren Zitrusnoten und gerösteter Pekannuss für Abend-Filterkaffee.',
      shippingSummary: 'Versand binnen 24h in klimaversiegelter Packung',
      specs: [
        { label: 'Entkoffeinierung', value: '100% chemiefreies Swiss-Water-Verfahren' },
        { label: 'Herkunft', value: 'Chiapas-Hochland, Mexiko' },
        { label: 'Zubereitung', value: 'Filtermaschine, Chemex, AeroPress' },
      ],
    },
  },
  'hc-hospitality-latte-cup-espresso-bundle': {
    ar: {
      name: 'طقم أكواب كابتشينو بورسلين باريستا مع صحون وملاعق ستانلس (24 قطعة)',
      description:
        'أكواب كابتشينو بورسلين تجارية سميكة الجدران سعة 190 مل مع صحون متطابقة وملاعق ستانلس 18/10 للحفاظ على حرارة الكريما.',
      shippingSummary: 'كرتون سيراميك تجاري مقسم ومقاوم للصدمات',
      specs: [
        { label: 'سعة الكوب', value: '190 مل تصميم توليب للمسابقات' },
        { label: 'المحتويات', value: '8 أكواب + 8 صحون + 8 ملاعق (24 قطعة)' },
        { label: 'تحمل غسالة الأطباق', value: 'معدل تجاري عالي الحرارة +2,000 دورة' },
      ],
    },
    fr: {
      name: 'Service HoReCa Tasses Cappuccino Porcelaine & Cuillères Inox (24 Pièces)',
      description:
        'Tasses tulipe à cappuccino en porcelaine vitrifiée épaisse de 190 ml avec sous-tasses assorties et cuillères en inox brossé 18/10.',
      shippingSummary: 'Carton compartimenté antichoc spécial céramique',
      specs: [
        { label: 'Contenance', value: '190 ml Profil Tulipe Compétition' },
        { label: 'Contenu', value: '8 Tasses + 8 Sous-tasses + 8 Cuillères (24 pièces)' },
        { label: 'Lave-vaisselle', value: 'Qualité commerciale +2 000 cycles' },
      ],
    },
    es: {
      name: 'Juego HoReCa Tazas de Cappuccino Porcelana y Cucharas Inox (24 Piezas)',
      description:
        'Tazas tulipán de porcelana vitrificada de pared gruesa de 190 ml con platos a juego y cucharas de acero inoxidable cepillado 18/10.',
      shippingSummary: 'Caja compartimentada antigolpes para cerámica comercial',
      specs: [
        { label: 'Capacidad', value: '190 ml Perfil Tulipán Competición' },
        { label: 'Contenido', value: '8 Tazas + 8 Platos + 8 Cucharas (24 piezas)' },
        { label: 'Lavavajillas', value: 'Grado comercial alta temperatura +2.000 ciclos' },
      ],
    },
    de: {
      name: 'Porzellan-Cappuccinotassen & Edelstahllöffel HoReCa-Set (24-teilig)',
      description:
        'Dickwandige 190ml Gastronomie-Porzellantassen im Tulpen-Profil mit passenden Untertassen und gebürsteten 18/10 Edelstahllöffeln.',
      shippingSummary: 'Stoßfester Fachkarton für Gastronomieporzellan',
      specs: [
        { label: 'Füllmenge', value: '190ml Barista-Tulpenprofil' },
        { label: 'Inhalt', value: '8 Tassen + 8 Untertassen + 8 Löffel (24 Teile)' },
        { label: 'Spülmaschinentauglich', value: 'Gastronomie-Hochtemperatur +2.000 Spülgänge' },
      ],
    },
  },
};

export const SELLER_OR_MFG_TRANSLATIONS: Record<string, Record<Lang4, string>> = {
  'Aurum Specialty Roastery': {
    ar: 'محمصة أوروم المختصة',
    fr: 'Torréfaction de Spécialité Aurum',
    es: 'Tostadora de Especialidad Aurum',
    de: 'Aurum Spezialitätenrösterei',
  },
  'European Coffee Trade Desk': {
    ar: 'مكتب تجارة القهوة الأوروبي',
    fr: 'Bureau Européen du Négoce Café',
    es: 'Mesa Europea de Comercio de Café',
    de: 'Europäischer Kaffee-Handelsdesk',
  },
  'North America Beverage Supply': {
    ar: 'مزود مشروبات أمريكا الشمالية',
    fr: 'Fournisseur Boissons Amérique du Nord',
    es: 'Suministros de Bebidas Norteamérica',
    de: 'Nordamerika Getränke-Großhandel',
  },
  'Hospitality Machinery Hub': {
    ar: 'مركز معدات الضيافة والمقاهي',
    fr: 'Centre Équipements Hôtellerie',
    es: 'Centro de Maquinaria HoReCa',
    de: 'Gastronomie-Maschinenzentrum',
  },
  'Roasting Machinery OEM': {
    ar: 'مصنّع معدات التحميص OEM',
    fr: 'Constructeur Torréfaction OEM',
    es: 'Fabricante OEM de Tostadores',
    de: 'Röstmaschinen-OEM',
  },
  'Green Coffee Trade Desk': {
    ar: 'مكتب تجارة البن الأخضر',
    fr: 'Négoce International Café Vert',
    es: 'Mesa de Comercio de Café Verde',
    de: 'Rohkaffee-Handelsdesk',
  },
  'MENA Hospitality Supply': {
    ar: 'مزود ضيافة الشرق الأوسط وشمال أفريقيا',
    fr: 'Fournisseur Hôtellerie MENA',
    es: 'Suministro Hostelería MENA',
    de: 'MENA Gastronomiebedarf',
  },
  'Hospitality Interiors Studio': {
    ar: 'استوديو تجهيزات الضيافة',
    fr: 'Studio Aménagement Hôtellerie',
    es: 'Estudio de Equipamiento Hostelería',
    de: 'Gastronomie-Ausstattungsstudio',
  },
  'Kyoto Shade-Grown Tea House': {
    ar: 'دار شاي كيوتو المظلل',
    fr: 'Maison de Thé Ombragé de Kyoto',
    es: 'Casa de Té de Sombra de Kioto',
    de: 'Kyoto Schattentee-Manufaktur',
  },
  'Botanical Barista Syrup Studio': {
    ar: 'استوديو شراب الباريستا النباتي',
    fr: 'Studio Sirops Botaniques Barista',
    es: 'Estudio de Siropes Botánicos Barista',
    de: 'Botanisches Barista-Sirup-Studio',
  },
  'Specialty Café Creations Lab': {
    ar: 'مختبر ابتكارات المقاهي المختصة',
    fr: 'Atelier Créations Café de Spécialité',
    es: 'Laboratorio de Creaciones Café',
    de: 'Spezialitäten-Café-Kreativlabor',
  },
};

export const COUPON_DESC_TRANSLATIONS: Record<string, Record<Lang4, string>> = {
  CAFFE10: {
    ar: 'خصم ترحيبي تجاري 10% على الطلبات التي تتجاوز $40 USD',
    fr: 'Remise commerciale de bienvenue de 10 % sur les commandes dès 40 USD',
    es: '10 % de descuento comercial de bienvenida en pedidos superiores a $40 USD',
    de: '10 % Willkommens-Handelsrabatt auf Bestellungen über $40 USD',
  },
  WHOLESALE15: {
    ar: 'خصم B2B بنسبة 15% على المعدات والبن الأخضر فوق $300 USD',
    fr: 'Remise B2B de 15 % sur équipements & lots de café vert dès 300 USD',
    es: '15 % de descuento B2B en maquinaria y lotes de grano verde desde $300 USD',
    de: '15 % B2B-Großhandelsrabatt auf Maschinen & Rohkaffee ab $300 USD',
  },
};

export const NEWS_TRANSLATIONS: Record<
  string,
  Record<Lang4, { title: string; category: string; date: string; readTime: string; excerpt: string }>
> = {
  'news-harvest-2026': {
    ar: {
      title: 'زخم متزايد لمحاصيل شرق أفريقيا المغسولة وصادرات المطاحن الصغيرة المتتبعة',
      category: 'ذكاء المنشأ',
      date: 'ديسمبر 2026',
      readTime: 'قراءة 4 دقائق',
      excerpt:
        'تؤمّن المحامص في أوروبا وشمال أفريقيا عقوداً آجلة لمحاصيل البوربون المغسول ويرجاتشيف قبل ذروة وصول الموانئ.',
    },
    fr: {
      title: 'Essor des lots lavés d’Afrique de l’Est et exportations traçables des micro-stations',
      category: 'Veille Origines',
      date: 'Décembre 2026',
      readTime: '4 min de lecture',
      excerpt:
        'Les torréfacteurs d’Europe et d’Afrique du Nord verrouillent leurs contrats à terme sur les lots Bourbon lavés et Yirgacheffe.',
    },
    es: {
      title: 'Los lotes lavados de África Oriental y micro-beneficios trazables ganan impulso',
      category: 'Inteligencia de Origen',
      date: 'Diciembre 2026',
      readTime: '4 min lectura',
      excerpt:
        'Tostadores en Europa y el Norte de África aseguran contratos anticipados de Bourbon lavado y Yirgacheffe antes de la llegada a puerto.',
    },
    de: {
      title: 'Gewaschene Ostafrika-Lots & rückverfolgbare Micro-Mill-Exporte legen zu',
      category: 'Herkunfts-Briefing',
      date: 'Dezember 2026',
      readTime: '4 Min. Lesezeit',
      excerpt:
        'Röstereien in Europa und Nordafrika sichern sich frühzeitig Terminkontrakte auf gewaschenen Bourbon und Yirgacheffe.',
    },
  },
  'news-roasting-efficiency': {
    ar: {
      title: 'المحامص الكهربائية والهجينة التجارية تخفض انبعاثات المصانع المتوسطة',
      category: 'هندسة التحميص',
      date: 'نوفمبر 2026',
      readTime: 'قراءة 5 دقائق',
      excerpt:
        'تتيح محامص الأسطوانة المزودة بمبادلات حرارية مستردة الحفاظ على استقرار حراري بدفعات 15-60 كجم مع استهلاك طاقة أقل.',
    },
    fr: {
      title: 'Les torréfacteurs électriques et hybrides réduisent les émissions des ateliers',
      category: 'Ingénierie Torréfaction',
      date: 'Novembre 2026',
      readTime: '5 min de lecture',
      excerpt:
        'Les tambours à récupération de chaleur permettent aux unités de 15 à 60 kg de maintenir une stabilité thermique avec moins d’énergie.',
    },
    es: {
      title: 'Tostadores comerciales eléctricos e híbridos reducen emisiones en tostadoras medianas',
      category: 'Ingeniería de Tueste',
      date: 'Noviembre 2026',
      readTime: '5 min lectura',
      excerpt:
        'Los tostadores de tambor con recirculación térmica permiten a lotes de 15 a 60 kg mantener estabilidad con menor consumo.',
    },
    de: {
      title: 'Elektrische & hybride Gewerberöster senken Emissionen mittlerer Röstereien',
      category: 'Rösttechnik',
      date: 'November 2026',
      readTime: '5 Min. Lesezeit',
      excerpt:
        'Trommelröster mit Wärmerückgewinnung ermöglichen 15–60kg-Chargen konstante Temperaturkurven bei geringerem Energiebedarf.',
    },
  },
  'news-commercial-espresso': {
    ar: {
      title: 'معمارية الإسبريسو متعددة الغلايات والحجمية للضيافة عالية الكثافة',
      category: 'تقرير المعدات',
      date: 'نوفمبر 2026',
      readTime: 'قراءة 3 دقائق',
      excerpt:
        'توحد غلايات PID المستقلة لكل مجموعة مع مطاحن الوزن الحجمي نتائج الاستخلاص عبر ورديات الباريستا المتعددة.',
    },
    fr: {
      title: 'Architecture expresso multi-chaudières volumétrique pour la haute affluence',
      category: 'Brève Équipement',
      date: 'Novembre 2026',
      readTime: '3 min de lecture',
      excerpt:
        'Les chaudières PID indépendantes par groupe et les moulins gravimétriques standardisent l’extraction sur chaque service.',
    },
    es: {
      title: 'Arquitectura espresso volumétrica multicaldera para hostelería de alto volumen',
      category: 'Informe de Equipos',
      date: 'Noviembre 2026',
      readTime: '3 min lectura',
      excerpt:
        'Las calderas PID independientes por grupo y los molinos gravimétricos estandarizan la extracción entre turnos de baristas.',
    },
    de: {
      title: 'Volumetrische Multiboiler-Espressotechnik für hohe Gastronomie-Frequenz',
      category: 'Technik-Briefing',
      date: 'November 2026',
      readTime: '3 Min. Lesezeit',
      excerpt:
        'Unabhängige Gruppen-PID-Kessel und gravimetrische Mühlen standardisieren die Extraktion über alle Barista-Schichten hinweg.',
    },
  },
};

export const REVIEW_TRANSLATIONS: Record<string, Record<Lang4, { authorName: string; comment: string }>> = {
  'rev-1': {
    ar: {
      authorName: 'كريم ب.',
      comment: 'نكهة برغموت وزهرية نقية على V60 عند 93 درجة مئوية. تحميص متجانس جداً.',
    },
    fr: {
      authorName: 'Karim B.',
      comment: 'Arôme propre de bergamote et notes florales en V60 à 93°C. Développement de torréfaction très régulier.',
    },
    es: {
      authorName: 'Karim B.',
      comment: 'Aroma floral limpio a bergamota en V60 a 93°C. Desarrollo de tueste muy constante.',
    },
    de: {
      authorName: 'Karim B.',
      comment: 'Klares florales Bergamotte-Aroma im V60 bei 93°C. Sehr gleichmäßige Röstentwicklung.',
    },
  },
  'rev-2': {
    ar: {
      authorName: 'إيلينا ر.',
      comment: 'وضوح وحلاوة رائعة حتى عند تحضيرها كجرعة إسبريسو حديثة خفيفة.',
    },
    fr: {
      authorName: 'Elena R.',
      comment: 'Belle clarté et douceur remarquable même en extraction expresso claire moderne.',
    },
    es: {
      authorName: 'Elena R.',
      comment: 'Gran claridad y dulzor incluso como espresso moderno de tueste ligero.',
    },
    de: {
      authorName: 'Elena R.',
      comment: 'Große Klarheit und Süße selbst als moderner heller Espresso-Shot.',
    },
  },
  'rev-3': {
    ar: {
      authorName: 'مقهى ومحمصة الدار البيضاء',
      comment: 'ثبات حراري صلب خلال ذروة الصباح؛ استرجاع البخار يواكب الطلبات المتتالية بسهولة.',
    },
    fr: {
      authorName: 'Casablanca Roastery Café',
      comment: 'Stabilité thermique irréprochable pendant le rush matinal ; la puissance vapeur suit le rythme sans faiblir.',
    },
    es: {
      authorName: 'Casablanca Roastery Café',
      comment: 'Estabilidad térmica impecable en horas punta; la recuperación de vapor sigue el ritmo de servicio continuo.',
    },
    de: {
      authorName: 'Casablanca Roastery Café',
      comment: 'Felsenfeste Temperaturstabilität im Morgenbetrieb; die Dampfleistung hält bei Serienbezügen mühelos mit.',
    },
  },
};
