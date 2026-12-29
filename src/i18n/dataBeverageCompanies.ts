import { CoreLocale } from '../types/marketplace';

type Lang4 = Exclude<CoreLocale, 'en'>;

export interface LocalizedBeverageCompanyEntry {
  headquarters: string;
  description: string;
  manufacturingActivities: string[];
  publicContactInfo: string;
}

export const BEVERAGE_COMPANY_TRANSLATIONS: Record<
  string,
  Record<Lang4, LocalizedBeverageCompanyEntry>
> = {
  monin: {
    ar: {
      headquarters: 'بورج، فرنسا',
      description:
        'جورج مونين شركة فرنسية عريقة لإنتاج نكهات القهوة الفاخرة وهريس الفواكه النباتية وصلصات الباريستا وقواعد الموكتيلات الخالية من الكحول الموزعة في أكثر من 150 دولة.',
      manufacturingActivities: [
        'نكهات القهوة النباتية ومركزات الكراميل والفانيليا',
        'قواعد موكتيلات خالية من الكحول وهريس الفواكه الطبيعي',
        'صلصات الباريستا الفاخرة ومستخلصات نكهة الكولد برو',
      ],
      publicContactInfo: 'البوابة العالمية للطهي والباريستا عبر https://www.monin.com/',
    },
    fr: {
      headquarters: 'Bourges, France',
      description:
        'Georges Monin SAS est une maison française historique de sirops gastronomiques pour café, purées de fruits, sauces barista et bases mocktails sans alcool dans plus de 150 pays.',
      manufacturingActivities: [
        'Sirops botaniques pour café, concentrés caramel et vanille',
        'Bases mocktails sans alcool et purées de fruits',
        'Sauces gastronomiques barista et extraits pour cold brew',
      ],
      publicContactInfo: 'Portail culinaire et barista mondial via https://www.monin.com/',
    },
    es: {
      headquarters: 'Bourges, Francia',
      description:
        'Georges Monin SAS es un productor francés tradicional de siropes gourmet para café, purés de frutas botánicos, salsas barista y bases sin alcohol en más de 150 países.',
      manufacturingActivities: [
        'Siropes botánicos para café, concentrados de caramelo y vainilla',
        'Bases de mocktail sin alcohol y purés de frutas',
        'Salsas gourmet barista y extractos para cold brew',
      ],
      publicContactInfo: 'Portal culinario y barista oficial en https://www.monin.com/',
    },
    de: {
      headquarters: 'Bourges, Frankreich',
      description:
        'Georges Monin SAS ist ein französischer Traditionshersteller von Gourmet-Kaffeesirups, Fruchtpürees, Barista-Saucen und alkoholfreien Mocktail-Basen in über 150 Ländern.',
      manufacturingActivities: [
        'Botanische Kaffeesirups, Karamell- & Vanillekonzentrate',
        'Alkoholfreie Mocktail-Basen & Fruchtpürees',
        'Gourmet-Barista-Saucen & Cold-Brew-Aromaextrakte',
      ],
      publicContactInfo: 'Offizielles globales Barista-Portal über https://www.monin.com/',
    },
  },
  'ito-en': {
    ar: {
      headquarters: 'طوكيو، اليابان',
      description:
        'إيتو إن هي الشركة اليابانية الرائدة في الشاي الأخضر والماتشا الاحتفالية، وتوفر السينتشا المعبأة وماتشا أوجي المطحونة بالحجر ونقيع المقاهي على البارد.',
      manufacturingActivities: [
        'طحن ماتشا أوجي وكيوتو الاحتفالية والطهي بالحجر',
        'تعبئة الشاي الأخضر الياباني المخمر على البارد غير المحلى',
        'زراعة أوراق الشاي التعاقدية المباشرة في أنحاء اليابان',
      ],
      publicContactInfo: 'البوابة المؤسسية وتصدير الشاي عبر https://www.itoen-global.com/',
    },
    fr: {
      headquarters: 'Tokyo, Japon',
      description:
        'ITO EN, Ltd. est le leader japonais du thé vert et du matcha cérémoniel, fournissant sencha en bouteille, matcha d’Uji moulu sur pierre et infusions à froid.',
      manufacturingActivities: [
        'Matcha cérémoniel et culinaire d’Uji et Kyoto moulu sur pierre',
        'Embouteillage de thé vert japonais infusé à froid sans sucre',
        'Agronomie contractuelle directe de thé au Japon',
      ],
      publicContactInfo: 'Portail officiel et exports thé via https://www.itoen-global.com/',
    },
    es: {
      headquarters: 'Tokio, Japón',
      description:
        'ITO EN, Ltd. es el fabricante líder japonés de té verde y matcha ceremonial, suministrando sencha embotellado, matcha de Uji molido en piedra e infusiones en frío.',
      manufacturingActivities: [
        'Matcha ceremonial y culinario de Uji y Kioto molido en piedra',
        'Embotellado de té verde japonés macerado en frío sin azúcar',
        'Agronomía directa por contrato de hojas de té en Japón',
      ],
      publicContactInfo: 'Portal corporativo y exportación de té en https://www.itoen-global.com/',
    },
    de: {
      headquarters: 'Tokio, Japan',
      description:
        'ITO EN, Ltd. ist Japans führender Hersteller von Grüntee und zeremoniellem Matcha, bekannt für kalt gebrühten Sencha und steingemahlenen Uji-Matcha.',
      manufacturingActivities: [
        'Steingemahlener Uji- & Kyoto-Zeremonien- sowie Koch-Matcha',
        'Abfüllung von ungesüßtem kalt gebrühtem japanischem Grüntee',
        'Direkter Vertragsanbau für Teeblätter in ganz Japan',
      ],
      publicContactInfo: 'Offizielles Unternehmens- & Tee-Exportportal über https://www.itoen-global.com/',
    },
  },
  't2-tea': {
    ar: {
      headquarters: 'ملبورن، فيكتوريا، أستراليا',
      description:
        'تي تو دار شاي أوراق مختصة تأسست في ملبورن وتبدع خلطات نباتية وأطقم ماتشا احتفالية وتوليفات شاي بارد للمقاهي ومجموعات الضيافة.',
      manufacturingActivities: [
        'مزج شاي الأوراق الكاملة والنقيع النباتي العطري',
        'خلطات الشاي المثلج والتخمير البارد أحادية المنشأ',
        'أدوات الشاي المستدامة وعلب المقاهي المعدنية',
      ],
      publicContactInfo: 'دليل الضيافة والمتاجر الرسمي عبر https://www.t2tea.com/',
    },
    fr: {
      headquarters: 'Melbourne, Victoria, Australie',
      description:
        'T2 Tea est une maison de thé en feuilles fondée à Melbourne, créant des mélanges botaniques, coffrets matcha et infusions à froid pour cafés et hôtels.',
      manufacturingActivities: [
        'Assemblage de thés en feuilles entières et infusions botaniques',
        'Thés glacés et mélanges d’infusion à froid d’origine unique',
        'Accessoires à thé durables B Corp et boîtes café',
      ],
      publicContactInfo: 'Annuaire officiel hôtellerie et boutiques via https://www.t2tea.com/',
    },
    es: {
      headquarters: 'Melbourne, Victoria, Australia',
      description:
        'T2 Tea es una casa de té en hoja suelta fundada en Melbourne que elabora mezclas botánicas, sets de matcha e infusiones en frío para cafeterías y hoteles.',
      manufacturingActivities: [
        'Mezcla de té en hoja entera e infusiones botánicas aromáticas',
        'Té helado de origen único y mezclas de maceración en frío',
        'Accesorios de té sostenibles B Corp y latas para cafetería',
      ],
      publicContactInfo: 'Directorio oficial de hostelería y tiendas en https://www.t2tea.com/',
    },
    de: {
      headquarters: 'Melbourne, Victoria, Australien',
      description:
        'T2 Tea ist ein in Melbourne gegründetes Teehaus für lose Spezialitätentees, botanische Mischungen, Matcha-Sets und Kaltaufgüsse für die Gastronomie.',
      manufacturingActivities: [
        'Mischen von Ganzblatt-Tees & aromatischen Kräuterinfusionen',
        'Single-Origin-Eistee & Cold-Steep Spezialitätenmischungen',
        'Nachhaltige Teekannen & Café-Vorratsdosen',
      ],
      publicContactInfo: 'Offizielles Gastronomie- & Shop-Verzeichnis über https://www.t2tea.com/',
    },
  },
  'harney-sons': {
    ar: {
      headquarters: 'ميلرتون، نيويورك، الولايات المتحدة',
      description:
        'هارني آند سونز شركة شاي عائلية أمريكية تستورد أكثر من 300 صنف من شاي المزارع الفردية وأكياس الحرير والماتشا للمقاهي العالمية.',
      manufacturingActivities: [
        'مزج شاي الأوراق السائبة الفاخر والأكياس الحريرية',
        'توريد برامج الشاي للضيافة والفنادق الفاخرة',
        'انتقاء الماتشا اليابانية والأولونغ والأعشاب الطبيعية',
      ],
      publicContactInfo: 'بوابة الجملة والضيافة الرسمية عبر https://www.harney.com/',
    },
    fr: {
      headquarters: 'Millerton, New York, États-Unis',
      description:
        'Harney & Sons Fine Teas est une maison familiale américaine sélectionnant plus de 300 thés de jardins d’origine, sachets soie et matcha pour les cafés.',
      manufacturingActivities: [
        'Assemblage de thés fins en vrac et sachets pyramide en soie',
        'Fourniture de cartes de thé pour hôtels de luxe et cafés',
        'Sélection de matcha japonais, oolong et tisanes botaniques',
      ],
      publicContactInfo: 'Portail gros et hôtellerie officiel via https://www.harney.com/',
    },
    es: {
      headquarters: 'Millerton, Nueva York, Estados Unidos',
      description:
        'Harney & Sons Fine Teas es una empresa familiar estadounidense que selecciona más de 300 variedades de té de finca, bolsitas de seda y matcha para cafeterías.',
      manufacturingActivities: [
        'Mezcla de té fino en hoja suelta y pirámides de seda',
        'Suministro de cartas de té para hostelería y hoteles de lujo',
        'Curación de matcha japonés, oolong e infusiones herbales',
      ],
      publicContactInfo: 'Portal oficial de mayoreo y hostelería en https://www.harney.com/',
    },
    de: {
      headquarters: 'Millerton, New York, Vereinigte Staaten',
      description:
        'Harney & Sons Fine Teas ist ein amerikanisches Familienunternehmen mit über 300 Sorten sortenreiner Blatt-Tees, Seidenpyramiden und Matcha für Cafés.',
      manufacturingActivities: [
        'Mischen feiner loser Tees & Seiden-Pyramidenbeutel',
        'Belieferung gehobener Hotellerie- & Café-Teeprogramme',
        'Kuratierung von japanischem Matcha, Oolong & Kräutertees',
      ],
      publicContactInfo: 'Offizielles Großhandels- & Gastronomieportal über https://www.harney.com/',
    },
  },
  'ahmad-tea': {
    ar: {
      headquarters: 'لندن، المملكة المتحدة',
      description:
        'أحمد تي شركة شاي بريطانية عائلية مقرها لندن، تصدّر الشاي الأسود وتوليفات الهيل العطرية وشاي النعناع الأخضر إلى أكثر من 80 دولة.',
      manufacturingActivities: [
        'تذوق ومزج الشاي الأسود السيلاني والآسام والكيني',
        'شاي أخضر بالنعناع على الطريقة المغربية ونقيع التخمير البارد',
        'شبكة توزيع دولية عبر أكثر من 80 دولة',
      ],
      publicContactInfo: 'الاستفسارات المؤسسية والتجارية عبر https://www.ahmadtea.com/',
    },
    fr: {
      headquarters: 'Londres, Royaume-Uni',
      description:
        'Ahmad Tea Ltd est une maison britannique familiale basée à Londres, exportant thés noirs, thés parfumés à la cardamome et thés verts à la menthe.',
      manufacturingActivities: [
        'Dégustation et assemblage de thés noirs de Ceylan, Assam et Kenya',
        'Thé vert à la menthe style marocain et infusions cold brew',
        'Distribution internationale dans plus de 80 pays',
      ],
      publicContactInfo: 'Demandes commerciales et siège via https://www.ahmadtea.com/',
    },
    es: {
      headquarters: 'Londres, Reino Unido',
      description:
        'Ahmad Tea Ltd es una empresa familiar británica con sede en Londres que exporta tés negros, mezclas aromáticas de cardamomo y té verde con menta en todo el mundo.',
      manufacturingActivities: [
        'Cata y mezcla de té negro de Ceilán, Assam y Kenia',
        'Té verde con menta estilo marroquí e infusiones en frío',
        'Distribución internacional en más de 80 países',
      ],
      publicContactInfo: 'Consultas corporativas y comerciales en https://www.ahmadtea.com/',
    },
    de: {
      headquarters: 'London, Vereinigtes Königreich',
      description:
        'Ahmad Tea Ltd ist ein britisches Familienteehaus aus London, das Schwarztees, aromatische Kardamommischungen und grünen Minztee weltweit exportiert.',
      manufacturingActivities: [
        'Verkostung und Mischung von Ceylon-, Assam- & Kenia-Schwarztees',
        'Marokkanisch inspirierter Minz-Grüntee & Cold-Brew-Infusionen',
        'Weltweiter Vertrieb in über 80 Ländern',
      ],
      publicContactInfo: 'Offizielle Unternehmens- & Handelsanfragen über https://www.ahmadtea.com/',
    },
  },
  'oatly-group': {
    ar: {
      headquarters: 'مالمو، السويد',
      description:
        'أوتلي شركة سويدية لتصنيع المشروبات النباتية، صُمم حليب الشوفان Barista Edition الخاص بها خصيصاً لتبخير الإسبريسو المختص ولاتيه الماتشا المثلج.',
      manufacturingActivities: [
        'تركيب حليب شوفان إنزيمي مصمم لرغوة الإسبريسو الدقيقة',
        'إنتاج لاتيه الشوفان الجاهز لبار القهوة المختصة',
        'أبحاث وتطوير بدائل الكريمة النباتية للمقاهي',
      ],
      publicContactInfo: 'البوابة الرسمية للباريستا وقطاع الضيافة عبر https://www.oatly.com/',
    },
    fr: {
      headquarters: 'Malmö, Suède',
      description:
        'Oatly Group AB est un fabricant suédois de boissons végétales dont la formule Barista Edition à l’avoine est conçue pour le micro-moussage expresso et le matcha latte.',
      manufacturingActivities: [
        'Formulation enzymatique de lait d’avoine pour micro-mousse expresso',
        'Production de lattes à l’avoine prêts à boire pour coffee shops',
        'R&D de crèmes végétales et boissons sans produits laitiers',
      ],
      publicContactInfo: 'Portail officiel barista et restauration via https://www.oatly.com/',
    },
    es: {
      headquarters: 'Malmö, Suecia',
      description:
        'Oatly Group AB es un fabricante sueco de bebidas vegetales cuya edición Barista Edition de avena está formulada para texturizar leche en espresso y matcha latte.',
      manufacturingActivities: [
        'Formulación enzimática de bebida de avena para microespuma de espresso',
        'Producción de café con avena listo para beber y barras de especialidad',
        'I+D de cremas vegetales sin lácteos para cafeterías',
      ],
      publicContactInfo: 'Portal oficial de baristas y foodservice en https://www.oatly.com/',
    },
    de: {
      headquarters: 'Malmö, Schweden',
      description:
        'Oatly Group AB ist ein schwedischer Hersteller pflanzlicher Getränke, dessen Barista Edition Haferdrink speziell für Espresso-Mikroschaum und Matcha Lattes entwickelt wurde.',
      manufacturingActivities: [
        'Enzymatische Haferdrink-Rezeptur für feinen Espresso-Mikroschaum',
        'Herstellung von trinkfertigen Hafer-Lattes für Spezialitätencafés',
        'F&E für pflanzliche Café-Alternativen ohne Milch',
      ],
      publicContactInfo: 'Offizielles Barista- & Gastronomieportal über https://www.oatly.com/',
    },
  },
  'las-marias': {
    ar: {
      headquarters: 'غوبرنادور فيراسورو، كوريينتس، الأرجنتين',
      description:
        'إستابليسيمينتو لاس مارياس هي المنتج الأرجنتيني التاريخي للمتة والشاي المختص، وتزود الأسواق الدولية بمحاصيل المتة التقليدية والنقيع النباتي.',
      manufacturingActivities: [
        'زراعة المتة أحادية المزرعة والتجفيف التقليدي sapecado',
        'معالجة مزارع الشاي الأسود والأخضر الأرجنتيني',
        'نقيع الأعشاب النباتية ومستخلصات المتة للمقاهي المختصة',
      ],
      publicContactInfo: 'البوابة المؤسسية والتصدير عبر https://www.lasmarias.com.ar/',
    },
    fr: {
      headquarters: 'Gobernador Virasoro, Corrientes, Argentine',
      description:
        'Establecimiento Las Marías est le producteur historique argentin de yerba maté et thés de spécialité, exportant récoltes de maté et infusions botaniques.',
      manufacturingActivities: [
        'Culture de yerba maté de domaine et séchage traditionnel sapecado',
        'Transformation de thés noirs et verts d’Argentine',
        'Infusions d’herbes botaniques et extraits de maté pour cafés',
      ],
      publicContactInfo: 'Portail officiel et exportations via https://www.lasmarias.com.ar/',
    },
    es: {
      headquarters: 'Gobernador Virasoro, Corrientes, Argentina',
      description:
        'Establecimiento Las Marías es el histórico productor argentino de yerba mate y té de especialidad, exportando cosechas tradicionales e infusiones botánicas.',
      manufacturingActivities: [
        'Cultivo de yerba mate de finca y secado tradicional sapecado',
        'Procesamiento de té negro y verde en fincas argentinas',
        'Infusiones herbales botánicas y extractos de mate para cafeterías',
      ],
      publicContactInfo: 'Portal corporativo y de exportación en https://www.lasmarias.com.ar/',
    },
    de: {
      headquarters: 'Gobernador Virasoro, Corrientes, Argentinien',
      description:
        'Establecimiento Las Marías ist Argentiniens Traditionsproduzent für Yerba Mate und Spezialitätentees und liefert Mate-Ernten und Kräuterinfusionen weltweit.',
      manufacturingActivities: [
        'Sortenreiner Yerba-Mate-Anbau & traditionelle Sapecado-Trocknung',
        'Verarbeitung argentinischer Schwarz- und Grüntees',
        'Botanische Kräuterinfusionen & Café-Mate-Extrakte',
      ],
      publicContactInfo: 'Offizielles Unternehmens- & Exportportal über https://www.lasmarias.com.ar/',
    },
  },
  'lavazza-group': {
    ar: {
      headquarters: 'تورينو، إيطاليا',
      description:
        'لويجي لافاتزا شركة تصنيع قهوة إيطالية تأسست في تورينو عام 1895، متخصصة في الخلطات المحمصة والقهوة المطحونة وأنظمة الكبسولات.',
      manufacturingActivities: [
        'تحميص الإسبريسو الصناعي ومزج المناشئ المتعددة',
        'تصنيع كبسولات القهوة المصنوعة من الألمنيوم والقابلة للتحلل',
        'توريد حبوب القهوة الكاملة لقطاع المطاعم والفنادق HoReCa',
      ],
      publicContactInfo: 'المعلومات المؤسسية والتجارية عبر https://www.lavazza.com/',
    },
    fr: {
      headquarters: 'Turin, Italie',
      description:
        'Luigi Lavazza S.p.A. est un torréfacteur italien fondé à Turin en 1895, spécialisé dans les assemblages torréfiés, moulus et capsules.',
      manufacturingActivities: [
        'Torréfaction industrielle d’expresso et assemblage multi-origines',
        'Fabrication de capsules de café aluminium et compostables',
        'Fourniture de café en grains pour la restauration et l’hôtellerie HoReCa',
      ],
      publicContactInfo: 'Informations institutionnelles et commerciales via https://www.lavazza.com/',
    },
    es: {
      headquarters: 'Turín, Italia',
      description:
        'Luigi Lavazza S.p.A. es un fabricante italiano de café fundado en Turín en 1895, especializado en mezclas tostadas, café molido y sistemas de cápsulas.',
      manufacturingActivities: [
        'Tostado industrial de espresso y mezcla multiorigen',
        'Fabricación de cápsulas compostables y de aluminio',
        'Suministro de grano entero para hostelería y restauración HoReCa',
      ],
      publicContactInfo: 'Información corporativa y comercial en https://www.lavazza.com/',
    },
    de: {
      headquarters: 'Turin, Italien',
      description:
        'Luigi Lavazza S.p.A. ist ein 1895 in Turin gegründeter italienischer Kaffeehersteller für Röstkaffee, gemahlenen Kaffee und Kapselsysteme.',
      manufacturingActivities: [
        'Industrielle Espressoröstung & Multi-Origin-Blending',
        'Fertigung kompostierbarer & Aluminium-Kaffeekapseln',
        'Ganze-Bohne-Belieferung für Gastronomie und HoReCa',
      ],
      publicContactInfo: 'Unternehmens- & Handelsinformationen über https://www.lavazza.com/',
    },
  },
  illycaffe: {
    ar: {
      headquarters: 'ترييستي، إيطاليا',
      description:
        'إيلي كافيه شركة تحميص قهوة إيطالية مقرها ترييستي، معروفة بعبوات الأرابيكا 100% المضغوطة بالنيتروجين وأنظمة Iperespresso.',
      manufacturingActivities: [
        'تحميص خلطة أرابيكا 100% المكونة من تسعة مناشئ',
        'التعبئة المعدنية المضغوطة بالنيتروجين وكبسولات Iperespresso',
        'هندسة آلات الإسبريسو وجودة الزراعة عبر Università del Caffè',
      ],
      publicContactInfo: 'بوابة العلامة وقطاع HoReCa عبر https://www.illy.com/',
    },
    fr: {
      headquarters: 'Trieste, Italie',
      description:
        'illycaffè S.p.A. est un torréfacteur italien basé à Trieste, reconnu pour ses boîtes 100% Arabica pressurisées à l’azote et ses systèmes Iperespresso.',
      manufacturingActivities: [
        'Torréfaction de l’assemblage signature 100% Arabica de neuf origines',
        'Conditionnement pressurisé à l’azote et capsules Iperespresso',
        'Agronomie qualité Università del Caffè et machines expresso',
      ],
      publicContactInfo: 'Portail officiel de la marque et HoReCa via https://www.illy.com/',
    },
    es: {
      headquarters: 'Trieste, Italia',
      description:
        'illycaffè S.p.A. es una empresa tostadora italiana con sede en Trieste, reconocida por sus latas presurizadas con nitrógeno 100% Arábica e Iperespresso.',
      manufacturingActivities: [
        'Tostado de mezcla insignia 100% Arábica de nueve orígenes',
        'Envasado presurizado con nitrógeno y cápsulas Iperespresso',
        'Agronomía de calidad Università del Caffè y máquinas espresso',
      ],
      publicContactInfo: 'Portal oficial de marca y HoReCa en https://www.illy.com/',
    },
    de: {
      headquarters: 'Triest, Italien',
      description:
        'illycaffè S.p.A. ist eine italienische Kaffeerösterei aus Triest, berühmt für stickstoffversiegelte 100% Arabica-Dosen und das Iperespresso-System.',
      manufacturingActivities: [
        'Röstung der Signature-Mischung aus neun 100%-Arabica-Herkünften',
        'Stickstoffdruck-Dosenverpackung & Iperespresso-Kapseln',
        'Università del Caffè Agronomie & Espressomaschinenbau',
      ],
      publicContactInfo: 'Offizielles Marken- & HoReCa-Portal über https://www.illy.com/',
    },
  },
  'la-marzocco': {
    ar: {
      headquarters: 'سكاربريا إي سان بييرو (فلورنسا)، إيطاليا',
      description:
        'تأسست في فلورنسا عام 1927، وتصنع لا مارزوكو يدوياً آلات الإسبريسو التجارية والمنزلية المستخدمة في المقاهي المختصة عالمياً.',
      manufacturingActivities: [
        'تصنيع آلات الإسبريسو التجارية ثنائية الغلاية من الفولاذ يدوياً',
        'هندسة الحرارة لمجموعات التحضير المشبعة والقياس الذكي IoT',
        'تصنيع آلات الإسبريسو المدمجة للمنزل والمحترفين',
      ],
      publicContactInfo: 'بوابة المصنّع والموزعين العالمية عبر https://www.lamarzocco.com/',
    },
    fr: {
      headquarters: 'Scarperia e San Piero (Florence), Italie',
      description:
        'Fondée à Florence en 1927, La Marzocco fabrique artisanalement des machines expresso commerciales et domestiques adoptées par les cafés de spécialité.',
      manufacturingActivities: [
        'Machines expresso commerciales double chaudière inox assemblées à la main',
        'Ingénierie thermique de groupes saturés et télémétrie IoT',
        'Machines expresso compactes domestiques et prosumer',
      ],
      publicContactInfo: 'Portail mondial fabricant & distributeurs via https://www.lamarzocco.com/',
    },
    es: {
      headquarters: 'Scarperia e San Piero (Florencia), Italia',
      description:
        'Fundada en Florencia en 1927, La Marzocco fabrica artesanalmente máquinas espresso comerciales y domésticas usadas en cafeterías de especialidad.',
      manufacturingActivities: [
        'Máquinas espresso comerciales de doble caldera en acero hechas a mano',
        'Ingeniería térmica de grupos saturados y telemetría IoT',
        'Fabricación de máquinas espresso compactas para hogar y prosumidor',
      ],
      publicContactInfo: 'Portal global de fabricante y distribuidores en https://www.lamarzocco.com/',
    },
    de: {
      headquarters: 'Scarperia e San Piero (Florenz), Italien',
      description:
        '1927 in Florenz gegründet, fertigt La Marzocco handgebaute Gewerbe- und Heim-Espressomaschinen für Spezialitätencafés weltweit.',
      manufacturingActivities: [
        'Handgefertigte Dualboiler-Gewerbe-Espressomaschinen aus Edelstahl',
        'Gesättigte Brühgruppenthermik & IoT-Telemetrie',
        'Kompakte Prosumer- & Heim-Espressomaschinen',
      ],
      publicContactInfo: 'Globales Hersteller- & Händlerportal über https://www.lamarzocco.com/',
    },
  },
  'nestle-coffee': {
    ar: {
      headquarters: 'فيفي، سويسرا',
      description:
        'تدير نستله منشآت عالمية لتصنيع القهوة الفورية والكبسولات تشمل بلورات القهوة الذائبة وبودات دولتشي غوستو وأنظمة نسبريسو.',
      manufacturingActivities: [
        'معالجة القهوة الذائبة المجففة بالتجميد وبالرذاذ',
        'أنظمة استخلاص الكبسولات وحلقات تدوير الألمنيوم',
        'برامج التوريد المستدام والمتجدد للبن الأخضر عالمياً',
      ],
      publicContactInfo: 'الاستفسارات المؤسسية عبر https://www.nestle.com/',
    },
    fr: {
      headquarters: 'Vevey, Suisse',
      description:
        'Nestlé S.A. exploite des sites mondiaux de café instantané et portionné couvrant le café soluble, les dosettes Dolce Gusto et les systèmes Nespresso.',
      manufacturingActivities: [
        'Transformation de café soluble lyophilisé et atomisé',
        'Systèmes d’extraction par capsules et filières de recyclage aluminium',
        'Programmes mondiaux d’approvisionnement régénératif en café vert',
      ],
      publicContactInfo: 'Demandes institutionnelles via https://www.nestle.com/',
    },
    es: {
      headquarters: 'Vevey, Suiza',
      description:
        'Nestlé S.A. opera plantas globales de café instantáneo y en cápsulas, desde café soluble liofilizado hasta cápsulas Dolce Gusto y sistemas Nespresso.',
      manufacturingActivities: [
        'Procesamiento de café soluble liofilizado y atomizado',
        'Sistemas de extracción en cápsulas y reciclaje de aluminio',
        'Programas globales de abastecimiento regenerativo de grano verde',
      ],
      publicContactInfo: 'Consultas corporativas en https://www.nestle.com/',
    },
    de: {
      headquarters: 'Vevey, Schweiz',
      description:
        'Nestlé S.A. betreibt weltweite Werke für löslichen Kaffee und Portionssysteme von Nescafé-Kristallen über Dolce Gusto bis Nespresso.',
      manufacturingActivities: [
        'Gefrier- und sprühgetrocknete lösliche Kaffeeverarbeitung',
        'Portionskapsel-Systeme & Aluminium-Recyclingkreisläufe',
        'Globale Programme für regenerativen Rohkaffeeanbau',
      ],
      publicContactInfo: 'Unternehmensanfragen über https://www.nestle.com/',
    },
  },
  'mahlkonig-hemro': {
    ar: {
      headquarters: 'هامبورغ، ألمانيا',
      description:
        'تصنّع مالكوينيغ مطاحن القهوة التجارية في ألمانيا منذ عام 1924، واضعةً المعايير العالمية لدقة التروس وتجانس الطحن.',
      manufacturingActivities: [
        'تصنيع التروس المسطحة الدقيقة وهندسة الطحن الصناعي',
        'مطاحن الإسبريسو بالوزن ومطاحن محلات التجزئة',
        'معايرة القهوة وتقنية توزيع حجم الجزيئات',
      ],
      publicContactInfo: 'البوابة الفنية والمبيعات عبر https://www.mahlkoenig.com/',
    },
    fr: {
      headquarters: 'Hambourg, Allemagne',
      description:
        'Mahlkönig fabrique des moulins à café commerciaux en Allemagne depuis 1924, établissant la référence mondiale de précision des meules.',
      manufacturingActivities: [
        'Usinage de meules plates de précision et broyage industriel',
        'Moulins expresso gravimétriques et moulins d’épicerie',
        'Calibration café et maîtrise de la granulométrie',
      ],
      publicContactInfo: 'Portail technique et commercial via https://www.mahlkoenig.com/',
    },
    es: {
      headquarters: 'Hamburgo, Alemania',
      description:
        'Mahlkönig fabrica molinillos comerciales en Alemania desde 1924, marcando el estándar mundial en precisión de muelas y uniformidad.',
      manufacturingActivities: [
        'Fabricación de muelas planas de precisión e ingeniería de molienda',
        'Molinos de espresso gravimétricos y para tiendas',
        'Calibración de café y control de distribución granulométrica',
      ],
      publicContactInfo: 'Portal técnico y de ventas en https://www.mahlkoenig.com/',
    },
    de: {
      headquarters: 'Hamburg, Deutschland',
      description:
        'Mahlkönig fertigt seit 1924 gewerbliche Kaffeemühlen in Deutschland und setzt weltweite Maßstäbe bei Mahlscheibenpräzision.',
      manufacturingActivities: [
        'Präzisions-Flachmahlscheibenfertigung & industrielle Mahltechnik',
        'Grind-by-Weight Espresso- & Ladenmühlen',
        'Kaffeekalibrierung & Partikelgrößenverteilungstechnologie',
      ],
      publicContactInfo: 'Technisches & Vertriebsportal über https://www.mahlkoenig.com/',
    },
  },
  'cooxupe-brazil': {
    ar: {
      headquarters: 'غواكسوبيه، ميناس جيرايس، البرازيل',
      description:
        'كوكسوبيه إحدى أكبر التعاونيات الزراعية للقهوة في العالم، وتضم آلاف المزارعين البرازيليين لتصدير البن الأخضر وتحميصه.',
      manufacturingActivities: [
        'تجميع وتصدير البن الأخضر أرابيكا على نطاق واسع',
        'الفرز البصري الآلي والتقشير والتخزين المتتبع',
        'زراعة القهوة البرازيلية المستدامة في سول دي ميناس وسيرادو',
      ],
      publicContactInfo: 'مكتب التصدير والتعاونية عبر https://www.cooxupe.com.br/',
    },
    fr: {
      headquarters: 'Guaxupé, Minas Gerais, Brésil',
      description:
        'Cooxupé est l’une des plus grandes coopératives caféières au monde, fédérant des milliers de producteurs brésiliens pour l’exportation et la torréfaction.',
      manufacturingActivities: [
        'Collecte coopérative à grande échelle et exportation de café vert Arabica',
        'Tri optique automatisé, décorticage et entreposage traçable',
        'Culture durable à Sul de Minas et Cerrado',
      ],
      publicContactInfo: 'Bureau export et coopérative via https://www.cooxupe.com.br/',
    },
    es: {
      headquarters: 'Guaxupé, Minas Gerais, Brasil',
      description:
        'Cooxupé es una de las mayores cooperativas cafetaleras del mundo, uniendo a miles de productores brasileños para exportación y tostado.',
      manufacturingActivities: [
        'Acopio cooperativo a gran escala y exportación de Arábica verde',
        'Clasificación óptica automatizada, trillado y trazabilidad',
        'Cultivo sostenible de café en Sul de Minas y Cerrado',
      ],
      publicContactInfo: 'Oficina de exportación y cooperativa en https://www.cooxupe.com.br/',
    },
    de: {
      headquarters: 'Guaxupé, Minas Gerais, Brasilien',
      description:
        'Cooxupé ist eine der größten Kaffee-Agrargenossenschaften der Welt und vereint tausende brasilianische Familienbetriebe für Rohkaffeeexport und Röstung.',
      manufacturingActivities: [
        'Genossenschaftliche Bündelung & Export von Arabica-Rohkaffee',
        'Automatisierte optische Sortierung, Schälung & rückverfolgbare Lagerung',
        'Nachhaltiger Kaffeeanbau in Sul de Minas & Cerrado',
      ],
      publicContactInfo: 'Export- & Genossenschaftsbüro über https://www.cooxupe.com.br/',
    },
  },
  'cafe-dubois-atlas': {
    ar: {
      headquarters: 'الدار البيضاء، المغرب',
      description:
        'محمصة مغربية تاريخية تشغّل خطوط تحميص أسطوانية صناعية لتزويد قطاع الضيافة والتجزئة في الدار البيضاء وشمال أفريقيا.',
      manufacturingActivities: [
        'التحميص التجاري والتعبئة للقهوة في شمال أفريقيا',
        'توريد المقاهي والفنادق HoReCa عبر المغرب والمنطقة',
      ],
      publicContactInfo: 'رابط الموقع الرسمي غير موثّق حالياً في الدليل',
    },
    fr: {
      headquarters: 'Casablanca, Maroc',
      description:
        'Torréfacteur marocain historique exploitant des lignes industrielles pour approvisionner l’hôtellerie et la distribution à Casablanca et en Afrique du Nord.',
      manufacturingActivities: [
        'Torréfaction commerciale et conditionnement en Afrique du Nord',
        'Approvisionnement HoReCa à travers le Maroc et l’hôtellerie régionale',
      ],
      publicContactInfo: 'URL officielle actuellement non vérifiée dans le répertoire',
    },
    es: {
      headquarters: 'Casablanca, Marruecos',
      description:
        'Histórica tostadora marroquí con líneas industriales de tambor para suministro de hostelería y venta minorista en Casablanca y el Norte de África.',
      manufacturingActivities: [
        'Tostado comercial y envasado de café en el Norte de África',
        'Suministro HoReCa para cafeterías y hoteles en Marruecos',
      ],
      publicContactInfo: 'Sitio web oficial no verificado actualmente en el directorio',
    },
    de: {
      headquarters: 'Casablanca, Marokko',
      description:
        'Historische marokkanische Rösterei mit industriellen Trommelröstlinien für Gastronomie und Einzelhandel in Casablanca und Nordafrika.',
      manufacturingActivities: [
        'Gewerbliche Kaffeeröstung & Verpackung in Nordafrika',
        'HoReCa-Cafébelieferung in Marokko und Nordafrika',
      ],
      publicContactInfo: 'Offizielle Website-URL im Verzeichnis derzeit nicht verifiziert',
    },
  },
  'yirgacheffe-union': {
    ar: {
      headquarters: 'أديس أبابا، إثيوبيا',
      description:
        'اتحاد تعاونيات إثيوبي يمثل محطات غسيل القهوة لصغار المزارعين في غيديو ويرجاتشيف، ويصدّر أرابيكا مختصة خضراء متتبعة.',
      manufacturingActivities: [
        'محطات غسيل أرابيكا المرتفعات وأسرة التجفيف الشمسية',
        'لوجستيات تصدير البن الأخضر مباشرة من إثيوبيا إلى المحامص العالمية',
      ],
      publicContactInfo: 'رابط الموقع الرسمي غير موثّق حالياً في الدليل',
    },
    fr: {
      headquarters: 'Addis-Abeba, Éthiopie',
      description:
        'Union coopérative éthiopienne représentant les stations de lavage de Gedeo et Yirgacheffe, exportant des cafés verts Arabica de spécialité traçables.',
      manufacturingActivities: [
        'Stations de lavage haute altitude et lits de séchage au soleil',
        'Logistique d’export direct de café vert depuis l’Éthiopie vers les torréfacteurs',
      ],
      publicContactInfo: 'URL officielle actuellement non vérifiée dans le répertoire',
    },
    es: {
      headquarters: 'Adís Abeba, Etiopía',
      description:
        'Unión cooperativa etíope que representa estaciones de lavado en Gedeo y Yirgacheffe, exportando Arábica verde de especialidad trazable.',
      manufacturingActivities: [
        'Estaciones de lavado de gran altitud y camas de secado solar',
        'Logística de exportación directa de grano verde desde Etiopía',
      ],
      publicContactInfo: 'Sitio web oficial no verificado actualmente en el directorio',
    },
    de: {
      headquarters: 'Addis Abeba, Äthiopien',
      description:
        'Äthiopischer Genossenschaftsverband von Kleinbauern-Waschstationen in Gedeo und Yirgacheffe für rückverfolgbaren Spezialitäten-Rohkaffee.',
      manufacturingActivities: [
        'Hochland-Arabica-Waschstationen & Sonnentrocknungsbeete',
        'Direkter Rohkaffee-Export aus Äthiopien an weltweite Röstereien',
      ],
      publicContactInfo: 'Offizielle Website-URL im Verzeichnis derzeit nicht verifiziert',
    },
  },
  'coca-cola-company': {
    ar: {
      headquarters: 'أتلانتا، جورجيا، الولايات المتحدة',
      description:
        'شركة كوكاكولا شركة مشروبات عالمية متكاملة توزع المشروبات الغازية والمياه ومشروبات الرياضة والعصائر والشاي والقهوة في أكثر من 200 دولة.',
      manufacturingActivities: [
        'تحضير مركزات المشروبات العالمية وشبكة شركاء التعبئة',
        'المشروبات الغازية والمرطبات الرياضية والشاي الجاهز',
        'المياه المعدنية الطبيعية والعصائر وخطوط القهوة الجاهزة RTD',
      ],
      publicContactInfo: 'بوابة الصحافة والمصانع العالمية عبر https://www.coca-colacompany.com/',
    },
    fr: {
      headquarters: 'Atlanta, Géorgie, États-Unis',
      description:
        'The Coca-Cola Company est un acteur mondial de boissons distribuant sodas, eaux, boissons sportives, jus, thés et cafés dans plus de 200 pays.',
      manufacturingActivities: [
        'Formulation mondiale de concentrés et réseau d’embouteilleurs partenaires',
        'Sodas gazeux, boissons d’hydratation sportive et thés prêts à boire',
        'Eaux minérales plates, jus et gammes de café RTD',
      ],
      publicContactInfo: 'Portail presse et embouteilleurs via https://www.coca-colacompany.com/',
    },
    es: {
      headquarters: 'Atlanta, Georgia, Estados Unidos',
      description:
        'The Coca-Cola Company es una empresa global de bebidas que distribuye refrescos, aguas, bebidas deportivas, zumos, tés y café en más de 200 países.',
      manufacturingActivities: [
        'Formulación global de concentrados y red de embotelladores',
        'Refrescos con gas, hidratación deportiva y té listo para beber',
        'Agua mineral, zumos y líneas de café RTD',
      ],
      publicContactInfo: 'Portal de prensa y embotelladores en https://www.coca-colacompany.com/',
    },
    de: {
      headquarters: 'Atlanta, Georgia, Vereinigte Staaten',
      description:
        'The Coca-Cola Company ist ein globaler Getränkekonzern für Erfrischungsgetränke, Wasser, Sportgetränke, Säfte, Tee und Kaffee in über 200 Ländern.',
      manufacturingActivities: [
        'Globale Getränkekonzentrat-Herstellung & Abfüllpartner-Netzwerk',
        'Kohlensäurehaltige Softdrinks, Sportgetränke & Eistees',
        'Mineralwasser, Säfte & RTD-Kaffeelinien',
      ],
      publicContactInfo: 'Globales Presse- & Abfüllerportal über https://www.coca-colacompany.com/',
    },
  },
  pepsico: {
    ar: {
      headquarters: 'بورتشيس، نيويورك، الولايات المتحدة',
      description:
        'بيبسيكو شركة رائدة عالمياً في الأغذية والمشروبات تدير مصانع تعبئة كبرى للمشروبات الغازية وتغذية الرياضيين والشاي المثلج والعصائر.',
      manufacturingActivities: [
        'تصنيع المشروبات الغازية ومشروبات الترطيب المتساوية التوتر',
        'عصر الفواكه وسلاسل إمداد المشروبات المبردة',
        'تعبئة مشروبات الطاقة والمشروبات الفوارة الوظيفية',
      ],
      publicContactInfo: 'العلاقات المؤسسية الرسمية عبر https://www.pepsico.com/',
    },
    fr: {
      headquarters: 'Purchase, New York, États-Unis',
      description:
        'PepsiCo, Inc. est un leader mondial de l’agroalimentaire et des boissons exploitant des sites d’embouteillage de sodas, boissons sportives, thés glacés et jus.',
      manufacturingActivities: [
        'Fabrication de boissons gazeuses et hydratation isotonique sportive',
        'Pressage de jus et chaînes logistiques réfrigérées',
        'Embouteillage de boissons énergisantes et fonctionnelles',
      ],
      publicContactInfo: 'Relations corporatives via https://www.pepsico.com/',
    },
    es: {
      headquarters: 'Purchase, Nueva York, Estados Unidos',
      description:
        'PepsiCo, Inc. es líder multinacional en alimentos y bebidas con grandes plantas embotelladoras de refrescos, nutrición deportiva, tés fríos y zumos.',
      manufacturingActivities: [
        'Elaboración de refrescos carbonatados e hidratación isotónica',
        'Prensado de zumos y cadenas de suministro refrigeradas',
        'Embotellado de bebidas energéticas y funcionales',
      ],
      publicContactInfo: 'Relaciones corporativas oficiales en https://www.pepsico.com/',
    },
    de: {
      headquarters: 'Purchase, New York, Vereinigte Staaten',
      description:
        'PepsiCo, Inc. ist ein globaler Lebensmittel- und Getränkekonzern mit großen Abfüllwerken für Softdrinks, Sportgetränke, Eistees und Säfte.',
      manufacturingActivities: [
        'Herstellung von Softdrinks & isotonischen Sportgetränken',
        'Saftpressung & gekühlte Getränke-Lieferketten',
        'Abfüllung von Energy- & Functional-Drinks',
      ],
      publicContactInfo: 'Offizielle Unternehmensbeziehungen über https://www.pepsico.com/',
    },
  },
  'danone-waters': {
    ar: {
      headquarters: 'باريس، فرنسا',
      description:
        'دانون مجموعة أغذية فرنسية متعددة الجنسيات تتصدر المياه المعدنية الطبيعية العالمية (إيفيان، فولفيك) ومشروبات الألبان والنباتية.',
      manufacturingActivities: [
        'حماية وتعبئة المياه المعدنية الطبيعية في جبال الألب',
        'تصنيع الألبان المخمرة بالبروبيوتيك ومشروبات الشوفان واللوز النباتية',
        'أنظمة التغليف الدائرية وإعادة تدوير rPET',
      ],
      publicContactInfo: 'بوابة الشركة والاستدامة عبر https://www.danone.com/',
    },
    fr: {
      headquarters: 'Paris, France',
      description:
        'Danone est un groupe agroalimentaire français leader mondial des eaux minérales naturelles (Evian, Volvic), boissons lactées et boissons végétales.',
      manufacturingActivities: [
        'Protection des impluviums et embouteillage d’eaux minérales alpines',
        'Boissons lactées fermentées et laits végétaux avoine/amande',
        'Systèmes d’emballage circulaire et plastique recyclé rPET',
      ],
      publicContactInfo: 'Portail groupe et durabilité via https://www.danone.com/',
    },
    es: {
      headquarters: 'París, Francia',
      description:
        'Danone es una multinacional francesa líder en aguas minerales naturales (Evian, Volvic), bebidas lácteas fermentadas y bebidas de origen vegetal.',
      manufacturingActivities: [
        'Protección de acuíferos alpinos y embotellado de agua mineral',
        'Bebidas lácteas probióticas y bebidas vegetales de avena y almendra',
        'Sistemas de envase circular y reciclado rPET',
      ],
      publicContactInfo: 'Portal corporativo y sostenibilidad en https://www.danone.com/',
    },
    de: {
      headquarters: 'Paris, Frankreich',
      description:
        'Danone ist ein französischer Lebensmittelkonzern, weltweit führend bei natürlichem Mineralwasser (Evian, Volvic), Milch- und Pflanzendrinks.',
      manufacturingActivities: [
        'Quellschutz & Abfüllung alpiner Mineralwässer',
        'Fermentierte probiotische Milch- & Hafer-/Mandel-Pflanzendrinks',
        'Kreislaufsysteme & recycelte rPET-Verpackungen',
      ],
      publicContactInfo: 'Unternehmens- & Nachhaltigkeitsportal über https://www.danone.com/',
    },
  },
  'red-bull': {
    ar: {
      headquarters: 'فوشل أم سي، النمسا',
      description:
        'ريد بول شركة مشروبات نمساوية متخصصة في مشروبات الطاقة الوظيفية الموزعة في أكثر من 175 دولة.',
      manufacturingActivities: [
        'تعليب دقيق في النمسا وسويسرا باستخدام مياه جبال الألب',
        'إنتاج المشروبات الوظيفية الغنية بالكافيين والفيتامينات',
        'سلسلة التبريد والتوزيع بالتجزئة عالمياً',
      ],
      publicContactInfo: 'البوابة المؤسسية الرسمية عبر https://www.redbull.com/',
    },
    fr: {
      headquarters: 'Fuschl am See, Autriche',
      description:
        'Red Bull GmbH est une entreprise autrichienne spécialisée dans les boissons énergisantes fonctionnelles distribuées dans plus de 175 pays.',
      manufacturingActivities: [
        'Mise en canette de précision en Autriche et en Suisse à l’eau des Alpes',
        'Production de boissons fonctionnelles caféinées et vitaminées',
        'Chaîne du froid et distribution mondiale',
      ],
      publicContactInfo: 'Portail officiel de l’entreprise via https://www.redbull.com/',
    },
    es: {
      headquarters: 'Fuschl am See, Austria',
      description:
        'Red Bull GmbH es una compañía austriaca especializada en bebidas energéticas funcionales distribuidas en más de 175 países.',
      manufacturingActivities: [
        'Enlatado de precisión en Austria y Suiza con agua alpina',
        'Producción de bebidas funcionales con cafeína y vitaminas',
        'Cadena de frío y distribución global',
      ],
      publicContactInfo: 'Portal corporativo oficial en https://www.redbull.com/',
    },
    de: {
      headquarters: 'Fuschl am See, Österreich',
      description:
        'Die Red Bull GmbH ist ein österreichischer Getränkehersteller für funktionale Energy Drinks, vertrieben in über 175 Ländern.',
      manufacturingActivities: [
        'Präzisionsabfüllung in Österreich und der Schweiz mit Alpenwasser',
        'Produktion koffeinhaltiger & vitaminangereicherter Functional Drinks',
        'Globale Kühlketten- & Handelsdistribution',
      ],
      publicContactInfo: 'Offizielles Unternehmensportal über https://www.redbull.com/',
    },
  },
  'almarai-beverages': {
    ar: {
      headquarters: 'الرياض، المملكة العربية السعودية',
      description:
        'المراعي أكبر مصنّع متكامل رأسياً للألبان وعصائر الفاكهة الطازجة في الشرق الأوسط، وتزود منطقة الخليج يومياً بالمشروبات الطازجة.',
      manufacturingActivities: [
        'تربية وتعبئة مشروبات الألبان المبردة المتكاملة رأسياً',
        'تصنيع عصائر الفاكهة المعصورة على البارد وUHT في دول الخليج',
        'أسطول توزيع مبرد في الشرق الأوسط',
      ],
      publicContactInfo: 'بوابة الشركة والمستثمرين عبر https://www.almarai.com/',
    },
    fr: {
      headquarters: 'Riyad, Arabie saoudite',
      description:
        'Almarai est le plus grand fabricant intégré de produits laitiers et jus de fruits frais du Moyen-Orient, approvisionnant quotidiennement le Golfe.',
      manufacturingActivities: [
        'Production et embouteillage intégrés de boissons lactées fraîches',
        'Fabrication de jus de fruits pressés à froid et UHT dans le CCG',
        'Flotte de distribution réfrigérée au Moyen-Orient',
      ],
      publicContactInfo: 'Portail officiel et investisseurs via https://www.almarai.com/',
    },
    es: {
      headquarters: 'Riad, Arabia Saudita',
      description:
        'Almarai es el mayor fabricante integrado verticalmente de lácteos y zumos refrigerados de Oriente Medio, abasteciendo diariamente a la región del Golfo.',
      manufacturingActivities: [
        'Producción y embotellado integrado de bebidas lácteas frescas',
        'Elaboración de zumos prensados en frío y UHT en el CCG',
        'Flota de distribución refrigerada en Oriente Medio',
      ],
      publicContactInfo: 'Portal oficial de empresa e inversores en https://www.almarai.com/',
    },
    de: {
      headquarters: 'Riad, Saudi-Arabien',
      description:
        'Almarai ist der größte vertikal integrierte Milch- und Fruchtsafthersteller im Nahen Osten für frische tägliche Getränke in der Golfregion.',
      manufacturingActivities: [
        'Vertikal integrierte Milchgetränke-Produktion & Abfüllung',
        'Kaltgepresste & UHT-Fruchtsaftherstellung in den Golfstaaten',
        'Gekühlte Distributionsflotte im Nahen Osten',
      ],
      publicContactInfo: 'Offizielles Unternehmens- & Investorenportal über https://www.almarai.com/',
    },
  },
  'les-eaux-minerales-oulmes': {
    ar: {
      headquarters: 'الدار البيضاء، المغرب',
      description:
        'تأسست شركة المياه المعدنية أولماس عام 1933، وهي الرائدة في المغرب في تعبئة مياه أولماس الفوارة طبيعياً ومياه سيدي علي المعدنية.',
      manufacturingActivities: [
        'تعبئة المياه المعدنية الفوارة والساكنة في الأطلس المتوسط',
        'تعبئة المشروبات في PET والزجاج للأسواق المغربية وغرب أفريقيا',
      ],
      publicContactInfo: 'البوابة المؤسسية المغربية عبر https://www.oulmes.ma/',
    },
    fr: {
      headquarters: 'Casablanca, Maroc',
      description:
        'Fondée en 1933, Les Eaux Minérales d’Oulmès est le pionnier marocain de l’eau minérale embouteillant les sources naturelles Oulmès et Sidi Ali.',
      manufacturingActivities: [
        'Embouteillage d’eaux minérales volcaniques gazeuses et plates au Moyen Atlas',
        'Conditionnement PET et verre pour les marchés marocains et ouest-africains',
      ],
      publicContactInfo: 'Portail corporatif marocain via https://www.oulmes.ma/',
    },
    es: {
      headquarters: 'Casablanca, Marruecos',
      description:
        'Fundada en 1933, Les Eaux Minérales d’Oulmès es pionera en Marruecos en el embotellado de aguas minerales naturales con gas Oulmès y Sidi Ali.',
      manufacturingActivities: [
        'Embotellado de agua mineral volcánica con y sin gas en el Atlas Medio',
        'Envasado en PET y vidrio para Marruecos y África Occidental',
      ],
      publicContactInfo: 'Portal corporativo marroquí oficial en https://www.oulmes.ma/',
    },
    de: {
      headquarters: 'Casablanca, Marokko',
      description:
        '1933 gegründet, ist Les Eaux Minérales d’Oulmès Marokkos führender Mineralwasserproduzent für natürlich sprudelndes Oulmès und Sidi Ali Quellwasser.',
      manufacturingActivities: [
        'Abfüllung von vulkanischem Sprudel- & stillem Mineralwasser im Mittleren Atlas',
        'PET- & Glasabfüllung für Marokko und Westafrika',
      ],
      publicContactInfo: 'Offizielles marokkanisches Unternehmensportal über https://www.oulmes.ma/',
    },
  },
};
