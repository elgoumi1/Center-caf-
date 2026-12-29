import { CoreLocale } from '../types/marketplace';

type Lang4 = Exclude<CoreLocale, 'en'>;

export const BRAND_SPECIALTY_TRANSLATIONS: Record<string, Record<Lang4, string>> = {
  'Instant Coffee': { ar: 'قهوة فورية', fr: 'Café Instantané', es: 'Café Instantáneo', de: 'Instantkaffee' },
  'Freeze-Dried': { ar: 'مجفف بالتجميد', fr: 'Lyophilisé', es: 'Liofilizado', de: 'Gefriergetrocknet' },
  RTD: { ar: 'جاهز للشرب RTD', fr: 'Prêt à Boire', es: 'Listo para Beber', de: 'Trinkfertig (RTD)' },
  'Portioned Capsules': { ar: 'كبسولات مقنّنة', fr: 'Capsules Dosées', es: 'Cápsulas Dosificadas', de: 'Portionskapseln' },
  'Single-Origin Pods': { ar: 'كبسولات منشأ واحد', fr: 'Capsules Origine Unique', es: 'Cápsulas Origen Único', de: 'Single-Origin-Pods' },
  'Whole Bean': { ar: 'حبوب كاملة', fr: 'Grains Entiers', es: 'Grano Entero', de: 'Ganze Bohne' },
  Ground: { ar: 'قهوة مطحونة', fr: 'Moulu', es: 'Molido', de: 'Gemahlen' },
  'Keurig Pods': { ar: 'بودات كوريغ', fr: 'Dosettes Keurig', es: 'Cápsulas Keurig', de: 'Keurig Pods' },
  'Italian Espresso': { ar: 'إسبريسو إيطالي', fr: 'Expresso Italien', es: 'Espresso Italiano', de: 'Italienischer Espresso' },
  Beans: { ar: 'حبوب', fr: 'Grains', es: 'Granos', de: 'Bohnen' },
  Capsules: { ar: 'كبسولات', fr: 'Capsules', es: 'Cápsulas', de: 'Kapseln' },
  '100% Arabica': { ar: '100% أرابيكا', fr: '100% Arabica', es: '100% Arábica', de: '100% Arabica' },
  'Pressurized Tins': { ar: 'عبوات مضغوطة', fr: 'Boîtes Pressurisées', es: 'Latas Presurizadas', de: 'Druckdosen' },
  'Filter Coffee': { ar: 'قهوة فلتر', fr: 'Café Filtre', es: 'Café de Filtro', de: 'Filterkaffee' },
  'Organic Bio': { ar: 'عضوي Bio', fr: 'Bio Biologique', es: 'Orgánico Bio', de: 'Bio-Qualität' },
  Soluble: { ar: 'ذائب', fr: 'Soluble', es: 'Soluble', de: 'Löslich' },
  'Barista Espresso': { ar: 'إسبريسو باريستا', fr: 'Expresso Barista', es: 'Espresso Barista', de: 'Barista Espresso' },
  'Caffè Crema': { ar: 'كافيه كريما', fr: 'Caffè Crema', es: 'Caffè Crema', de: 'Caffè Crema' },
  Filter: { ar: 'فلتر', fr: 'Filtre', es: 'Filtro', de: 'Filter' },
  'Commercial Espresso': { ar: 'إسبريسو تجاري', fr: 'Expresso Commercial', es: 'Espresso Comercial', de: 'Gewerbe-Espresso' },
  'Neapolitan Dark Roast': { ar: 'تحميص نابولي داكن', fr: 'Torréfaction Napolitaine', es: 'Tueste Oscuro Napolitano', de: 'Neapolitanisch Dunkel' },
  'ESE Pods': { ar: 'بودات ESE', fr: 'Dosettes ESE', es: 'Monodosis ESE', de: 'ESE-Pads' },
  'Signature Blend': { ar: 'خلطة مميزة', fr: 'Mélange Signature', es: 'Mezcla Insignia', de: 'Signature Blend' },
  'Craft Dark Roast': { ar: 'تحميص داكن حرفي', fr: 'Torréfaction Artisanale', es: 'Tueste Oscuro Artesanal', de: 'Craft Dunkelröstung' },
  'Single Origin': { ar: 'منشأ واحد', fr: 'Origine Unique', es: 'Origen Único', de: 'Single Origin' },
  'Ground Filter': { ar: 'مطحون للفلتر', fr: 'Moulu Filtre', es: 'Molido Filtro', de: 'Filter-Mahlung' },
  Pods: { ar: 'كبسولات وبودات', fr: 'Dosettes', es: 'Cápsulas', de: 'Pods' },
  'Viennese Roast': { ar: 'تحميص فييني', fr: 'Torréfaction Viennoise', es: 'Tueste Vienés', de: 'Wiener Röstung' },
  'HoReCa Blends': { ar: 'خلطات الضيافة HoReCa', fr: 'Mélanges HoReCa', es: 'Mezclas HoReCa', de: 'HoReCa-Mischungen' },
  'Paper Filters': { ar: 'فلاتر ورقية', fr: 'Filtres Papier', es: 'Filtros de Papel', de: 'Papierfilter' },
  'Espresso 1882': { ar: 'إسبريسو 1882', fr: 'Expresso 1882', es: 'Espresso 1882', de: 'Espresso 1882' },
  'Compostable Pods': { ar: 'كبسولات قابلة للتحلل', fr: 'Dosettes Compostables', es: 'Cápsulas Compostables', de: 'Kompostierbare Pods' },
  'Pellini Top': { ar: 'بيليني توب', fr: 'Pellini Top', es: 'Pellini Top', de: 'Pellini Top' },
  'Gourmet Columbus': { ar: 'غورميه كولومبوس', fr: 'Gourmet Columbus', es: 'Gourmet Columbus', de: 'Gourmet Columbus' },
  HoReCa: { ar: 'الضيافة HoReCa', fr: 'HoReCa', es: 'HoReCa', de: 'HoReCa' },
  'Freeze-Dried Jars': { ar: 'برطمانات مجففة بالتجميد', fr: 'Bocaux Lyophilisés', es: 'Frascos Liofilizados', de: 'Gefriergetr. Gläser' },
  'Flavored Instant': { ar: 'فورية منكّهة', fr: 'Soluble Aromatisé', es: 'Instantáneo Saborizado', de: 'Aromatisiert Löslich' },
  'Rich Aroma': { ar: 'ريتش أروما', fr: 'Rich Aroma', es: 'Rich Aroma', de: 'Rich Aroma' },
  'Fine Aroma': { ar: 'فاين أروما', fr: 'Fine Aroma', es: 'Fine Aroma', de: 'Fine Aroma' },
  'Espresso 57': { ar: 'إسبريسو 57', fr: 'Espresso 57', es: 'Espresso 57', de: 'Espresso 57' },
  'Bean-to-Cup': { ar: 'من الحبة إلى الكوب', fr: 'Grain à Tasse', es: 'Superautomática', de: 'Kaffeevollautomaten' },
  'Manual Espresso': { ar: 'إسبريسو يدوي', fr: 'Expresso Manuel', es: 'Espresso Manual', de: 'Siebträger Manuell' },
  'Super-Automatic': { ar: 'سوبر أوتوماتيك', fr: 'Super-Automatique', es: 'Superautomática', de: 'Vollautomaten' },
  'Office Systems': { ar: 'أنظمة المكاتب', fr: 'Systèmes Bureau', es: 'Sistemas de Oficina', de: 'Bürosysteme' },
  'PID Espresso': { ar: 'إسبريسو بتحكم PID', fr: 'Expresso PID', es: 'Espresso PID', de: 'PID-Espresso' },
  'Integrated Grinders': { ar: 'مطاحن مدمجة', fr: 'Broyeurs Intégrés', es: 'Molinos Integrados', de: 'Integrierte Mühlen' },
  'Classic Pro': { ar: 'كلاسيك برو', fr: 'Classic Pro', es: 'Classic Pro', de: 'Classic Pro' },
  'Lever & Automatic': { ar: 'رافعة وأوتوماتيك', fr: 'Levier & Automatique', es: 'Palanca y Automática', de: 'Hebel & Automatik' },
  Automatic: { ar: 'أوتوماتيك', fr: 'Automatique', es: 'Automática', de: 'Automatik' },
  'Vending & HoReCa': { ar: 'البيع الآلي والضيافة', fr: 'Vending & HoReCa', es: 'Vending y HoReCa', de: 'Vending & HoReCa' },
  LatteGo: { ar: 'لاتيه جو', fr: 'LatteGo', es: 'LatteGo', de: 'LatteGo' },
  'Drip Brewers': { ar: 'صانعات التقطير', fr: 'Cafetières Filtre', es: 'Cafeteras de Goteo', de: 'Filtermaschinen' },
  'Compact Espresso': { ar: 'إسبريسو مدمج', fr: 'Expresso Compact', es: 'Espresso Compacto', de: 'Kompakt-Espresso' },
  'Burr Mills': { ar: 'مطاحن التروس', fr: 'Moulins à Meules', es: 'Molinillos de Muelas', de: 'Mahlwerke' },
  'EQ Series': { ar: 'سلسلة EQ', fr: 'Série EQ', es: 'Serie EQ', de: 'EQ-Serie' },
  'Built-In Espresso': { ar: 'إسبريسو مدمج بالمطبخ', fr: 'Expresso Encastrable', es: 'Espresso Integrable', de: 'Einbau-Espresso' },
  VeroCafe: { ar: 'فيروكافيه', fr: 'VeroCafe', es: 'VeroCafe', de: 'VeroCafe' },
  Tassimo: { ar: 'تاسيمو', fr: 'Tassimo', es: 'Tassimo', de: 'Tassimo' },
  'Dual-Boiler Commercial': { ar: 'ثنائي الغلاية تجاري', fr: 'Double Chaudière Pro', es: 'Doble Caldera Comercial', de: 'Dualboiler Gewerbe' },
  Linea: { ar: 'لينيا', fr: 'Linea', es: 'Linea', de: 'Linea' },
  Appia: { ar: 'أبيا', fr: 'Appia', es: 'Appia', de: 'Appia' },
  Aurelia: { ar: 'أوريليا', fr: 'Aurelia', es: 'Aurelia', de: 'Aurelia' },
  Grinders: { ar: 'مطاحن', fr: 'Moulins', es: 'Molinillos', de: 'Mühlen' },
  Silvia: { ar: 'سيلفيا', fr: 'Silvia', es: 'Silvia', de: 'Silvia' },
  'Classe Commercial': { ar: 'كلاس التجارية', fr: 'Classe Commercial', es: 'Classe Comercial', de: 'Classe Gewerbe' },
  'E61 Prosumer': { ar: 'E61 احترافي منزلي', fr: 'E61 Prosumer', es: 'E61 Prosumidor', de: 'E61 Prosumer' },
  'Rotary Pump': { ar: 'مضخة دورانية', fr: 'Pompe Rotative', es: 'Bomba Rotativa', de: 'Rotationspumpe' },
  Synchronika: { ar: 'سينكرونيكا', fr: 'Synchronika', es: 'Synchronika', de: 'Synchronika' },
  'Flow Control': { ar: 'تحكم بالتدفق', fr: 'Contrôle de Débit', es: 'Control de Flujo', de: 'Flow Control' },
  'Black Eagle': { ar: 'بلاك إيغل', fr: 'Black Eagle', es: 'Black Eagle', de: 'Black Eagle' },
  'Mythos Grinders': { ar: 'مطاحن ميثوس', fr: 'Moulins Mythos', es: 'Molinos Mythos', de: 'Mythos Mühlen' },
  EK43: { ar: 'EK43', fr: 'EK43', es: 'EK43', de: 'EK43' },
  'E65S GbW': { ar: 'E65S GbW', fr: 'E65S GbW', es: 'E65S GbW', de: 'E65S GbW' },
  Mignon: { ar: 'مينيون', fr: 'Mignon', es: 'Mignon', de: 'Mignon' },
  Atom: { ar: 'أتوم', fr: 'Atom', es: 'Atom', de: 'Atom' },
  Stepless: { ar: 'ضبط متدرج لا نهائي', fr: 'Réglage Continu', es: 'Ajuste Continuo', de: 'Stufenlos' },
  Encore: { ar: 'إنكور', fr: 'Encore', es: 'Encore', de: 'Encore' },
  Sette: { ar: 'سيتي', fr: 'Sette', es: 'Sette', de: 'Sette' },
  Vario: { ar: 'فاريو', fr: 'Vario', es: 'Vario', de: 'Vario' },
  Major: { ar: 'ميجور', fr: 'Major', es: 'Major', de: 'Major' },
  Kony: { ar: 'كوني', fr: 'Kony', es: 'Kony', de: 'Kony' },
  Philos: { ar: 'فيلوس', fr: 'Philos', es: 'Philos', de: 'Philos' },
  F64E: { ar: 'F64E', fr: 'F64E', es: 'F64E', de: 'F64E' },
  AllGround: { ar: 'أول جراوند', fr: 'AllGround', es: 'AllGround', de: 'AllGround' },
  'Batch Brewers': { ar: 'محضّرات الدفعات الكبيرة', fr: 'Cafetières Grand Volume', es: 'Cafeteras de Lote', de: 'Mengenbrüher' },
  'Commercial Thermal': { ar: 'حافظات حرارية تجارية', fr: 'Thermos Commerciaux', es: 'Termos Comerciales', de: 'Gewerbe-Thermokannen' },
  'A-Line Superautomatic': { ar: 'سوبر أوتوماتيك A-Line', fr: 'Super-Automatique A-Line', es: 'Superautomática A-Line', de: 'A-Line Vollautomat' },
  FoamMaster: { ar: 'فوم ماستر', fr: 'FoamMaster', es: 'FoamMaster', de: 'FoamMaster' },
  'Commercial Bean-to-Cup': { ar: 'تجارية من الحبة إلى الكوب', fr: 'Grain à Tasse Pro', es: 'Superautomática Comercial', de: 'Gewerbe-Vollautomaten' },
  'E61 Legend': { ar: 'أسطورة E61', fr: 'Légende E61', es: 'Leyenda E61', de: 'E61 Legend' },
  President: { ar: 'بريزيدنت', fr: 'President', es: 'President', de: 'President' },
};

export const BRAND_TRANSLATIONS: Record<
  string,
  Record<Lang4, { headquarters: string; summary: string }>
> = {
  nescafe: {
    ar: { headquarters: 'فيفي، سويسرا', summary: 'خط مرجعي عالمي للقهوة الفورية والذائبة.' },
    fr: { headquarters: 'Vevey, Suisse', summary: 'Référence mondiale du café soluble et instantané.' },
    es: { headquarters: 'Vevey, Suiza', summary: 'Línea de referencia mundial en café soluble e instantáneo.' },
    de: { headquarters: 'Vevey, Schweiz', summary: 'Globale Referenzlinie für löslichen und Instantkaffee.' },
  },
  nespresso: {
    ar: { headquarters: 'لوزان، سويسرا', summary: 'أنظمة كبسولات الإسبريسو المقننة وخلطات المنشأ الواحد.' },
    fr: { headquarters: 'Lausanne, Suisse', summary: 'Systèmes de capsules expresso portionnées et grands crus.' },
    es: { headquarters: 'Lausana, Suiza', summary: 'Sistemas de cápsulas espresso dosificadas y orígenes únicos.' },
    de: { headquarters: 'Lausanne, Schweiz', summary: 'Portionierte Espressokapsel-Systeme und Single-Origin-Sorten.' },
  },
  starbucks: {
    ar: { headquarters: 'سياتل، الولايات المتحدة', summary: 'خلطات تحميص دولية بدرجات تحميص خفيفة ومتوسطة وداكنة.' },
    fr: { headquarters: 'Seattle, États-Unis', summary: 'Assemblages internationaux en torréfactions blonde, médium et brune.' },
    es: { headquarters: 'Seattle, EE. UU.', summary: 'Mezclas internacionales de tostado suave, medio e intenso.' },
    de: { headquarters: 'Seattle, USA', summary: 'Internationale Röstungen in hellen, mittleren und dunklen Stufen.' },
  },
  lavazza: {
    ar: { headquarters: 'تورينو، إيطاليا', summary: 'محمصة إيطالية تاريخية مشهورة بنطاقي Espresso Italiano وTierra.' },
    fr: { headquarters: 'Turin, Italie', summary: 'Torréfacteur italien historique reconnu pour Espresso Italiano et Tierra.' },
    es: { headquarters: 'Turín, Italia', summary: 'Tostador italiano histórico famoso por Espresso Italiano y Tierra.' },
    de: { headquarters: 'Turin, Italien', summary: 'Historische italienische Rösterei bekannt für Espresso Italiano & Tierra.' },
  },
  illy: {
    ar: { headquarters: 'ترييستي، إيطاليا', summary: 'خلطات إسبريسو أرابيكا 100% معبأة بضغط النيتروجين.' },
    fr: { headquarters: 'Trieste, Italie', summary: 'Assemblages expresso 100% Arabica conditionnés sous azote.' },
    es: { headquarters: 'Trieste, Italia', summary: 'Mezclas espresso 100% Arábica en latas presurizadas con nitrógeno.' },
    de: { headquarters: 'Triest, Italien', summary: 'Stickstoff-versiegelte 100% Arabica Espressomischungen.' },
  },
  jacobs: {
    ar: { headquarters: 'بريمن، ألمانيا', summary: 'محمصة ألمانية عريقة تقدم Krönung وBio Natura.' },
    fr: { headquarters: 'Brême, Allemagne', summary: 'Torréfacteur allemand historique proposant Krönung et Bio Natura.' },
    es: { headquarters: 'Bremen, Alemania', summary: 'Histórico tostador alemán con gamas Krönung y Bio Natura.' },
    de: { headquarters: 'Bremen, Deutschland', summary: 'Deutsche Traditionsrösterei mit Krönung und Bio Natura.' },
  },
  tchibo: {
    ar: { headquarters: 'هامبورغ، ألمانيا', summary: 'تحميص أسطواني بطيء تقليدي للإسبريسو وكافيه كريما.' },
    fr: { headquarters: 'Hambourg, Allemagne', summary: 'Torréfaction lente traditionnelle au tambour pour expresso et crema.' },
    es: { headquarters: 'Hamburgo, Alemania', summary: 'Tostado lento tradicional en tambor para espresso y caffè crema.' },
    de: { headquarters: 'Hamburg, Deutschland', summary: 'Traditionell langsam trommelgerösteter Espresso und Caffè Crema.' },
  },
  segafredo: {
    ar: { headquarters: 'بولونيا، إيطاليا', summary: 'محمصة إسبريسو إيطالية كلاسيكية تخدم المقاهي عالمياً.' },
    fr: { headquarters: 'Bologne, Italie', summary: 'Torréfacteur expresso italien classique équipant les cafés du monde entier.' },
    es: { headquarters: 'Bolonia, Italia', summary: 'Clásico tostador italiano de espresso para cafeterías en todo el mundo.' },
    de: { headquarters: 'Bologna, Italien', summary: 'Klassischer italienischer Espressoröster für Cafés weltweit.' },
  },
  kimbo: {
    ar: { headquarters: 'نابولي، إيطاليا', summary: 'تقاليد التحميص النابوليتاني بنكهات تحميص داكن قوية.' },
    fr: { headquarters: 'Naples, Italie', summary: 'Tradition de torréfaction napolitaine aux profils intenses et corsés.' },
    es: { headquarters: 'Nápoles, Italia', summary: 'Tradición tostadora napolitana de perfiles oscuros intensos.' },
    de: { headquarters: 'Neapel, Italien', summary: 'Neapolitanische Rösttradition mit kräftigen dunklen Profilen.' },
  },
  'costa-coffee': {
    ar: { headquarters: 'دنستابل، المملكة المتحدة', summary: 'خلطة موكا إيطاليا المحمصة ببطء من أرابيكا وروبوستا.' },
    fr: { headquarters: 'Dunstable, Royaume-Uni', summary: 'Mélange Mocha Italia Arabica et Robusta torréfié lentement.' },
    es: { headquarters: 'Dunstable, Reino Unido', summary: 'Mezcla Mocha Italia de Arábica y Robusta tostada lentamente.' },
    de: { headquarters: 'Dunstable, Vereinigtes Königreich', summary: 'Langsam geröstete Mocha Italia Mischung aus Arabica & Robusta.' },
  },
  'douwe-egberts': {
    ar: { headquarters: 'أوتريخت، هولندا', summary: 'دار قهوة هولندية عريقة تابعة لمجموعة JDE Peet’s.' },
    fr: { headquarters: 'Utrecht, Pays-Bas', summary: 'Maison néerlandaise multicentenaire du groupe JDE Peet’s.' },
    es: { headquarters: 'Utrecht, Países Bajos', summary: 'Centenaria casa cafetera neerlandesa del grupo JDE Peet’s.' },
    de: { headquarters: 'Utrecht, Niederlande', summary: 'Traditionsreiches niederländisches Kaffeehaus unter JDE Peet’s.' },
  },
  'peets-coffee': {
    ar: { headquarters: 'إيمريفيل، الولايات المتحدة', summary: 'قهوة مختصة محمصة يدوياً على دفعات صغيرة.' },
    fr: { headquarters: 'Emeryville, États-Unis', summary: 'Café de spécialité torréfié artisanalement en petits lots.' },
    es: { headquarters: 'Emeryville, EE. UU.', summary: 'Café de especialidad tostado artesanalmente en pequeños lotes.' },
    de: { headquarters: 'Emeryville, USA', summary: 'Handgerösteter Spezialitätenkaffee in kleinen Chargen.' },
  },
  dunkin: {
    ar: { headquarters: 'كانتون، الولايات المتحدة', summary: 'قهوة تقطير وكبسولات بتحميص متوسط سلس.' },
    fr: { headquarters: 'Canton, États-Unis', summary: 'Café filtre et dosettes à torréfaction moyenne douce.' },
    es: { headquarters: 'Canton, EE. UU.', summary: 'Café de filtro y cápsulas de tueste medio suave.' },
    de: { headquarters: 'Canton, USA', summary: 'Sanfter mittelgerösteter Filter- und Kapselkaffee.' },
  },
  'julius-meinl': {
    ar: { headquarters: 'فيينا، النمسا', summary: 'محمصة مقاهي فيينا العريقة للضيافة والاستخدام المنزلي.' },
    fr: { headquarters: 'Vienne, Autriche', summary: 'Torréfacteur des cafés viennois pour hôtellerie et particuliers.' },
    es: { headquarters: 'Viena, Austria', summary: 'Tostador vienés histórico para hostelería y hogar.' },
    de: { headquarters: 'Wien, Österreich', summary: 'Wiener Kaffeehausrösterei für Gastronomie und Zuhause.' },
  },
  melitta: {
    ar: { headquarters: 'ميندن، ألمانيا', summary: 'رواد الترشيح الورقي اليدوي وتحميصات الفلتر.' },
    fr: { headquarters: 'Minden, Allemagne', summary: 'Pionniers des filtres papier et de la torréfaction filtre.' },
    es: { headquarters: 'Minden, Alemania', summary: 'Pioneros de la filtración en papel y tuestes de filtro.' },
    de: { headquarters: 'Minden, Deutschland', summary: 'Pioniere der Papierfiltration und Filterkaffeeröstungen.' },
  },
  'caffe-vergnano': {
    ar: { headquarters: 'سانتينا، إيطاليا', summary: 'محمصة عائلية من بيدمونت متخصصة بالتحميص الأسطواني البطيء.' },
    fr: { headquarters: 'Santena, Italie', summary: 'Torréfacteur familial piémontais spécialiste de la cuisson lente.' },
    es: { headquarters: 'Santena, Italia', summary: 'Tostador familiar del Piamonte centrado en el tueste lento en tambor.' },
    de: { headquarters: 'Santena, Italien', summary: 'Piemonteser Familienrösterei für langsame Trommelröstung.' },
  },
  pellini: {
    ar: { headquarters: 'فيرونا، إيطاليا', summary: 'محمصة فيرونا المنتجة لخلطات بتحميص الحمل الحراري اللطيف.' },
    fr: { headquarters: 'Vérone, Italie', summary: 'Torréfacteur véronais produisant des mélanges torréfiés en douceur.' },
    es: { headquarters: 'Verona, Italia', summary: 'Tostador veronés con mezclas de tostado suave por convección.' },
    de: { headquarters: 'Verona, Italien', summary: 'Veroneser Rösterei mit schonend konvektionsgerösteten Mischungen.' },
  },
  hausbrandt: {
    ar: { headquarters: 'ترييستي، إيطاليا', summary: 'محمصة ترييستي التاريخية التي تخدم المقاهي المختصة.' },
    fr: { headquarters: 'Trieste, Italie', summary: 'Maison historique de Trieste servant les bars à expresso.' },
    es: { headquarters: 'Trieste, Italia', summary: 'Histórica tostadora de Trieste para barras de especialidad.' },
    de: { headquarters: 'Triest, Italien', summary: 'Historische Rösterei aus Triest für Spezialitätenbars.' },
  },
  moccona: {
    ar: { headquarters: 'أمستردام، هولندا', summary: 'قهوة فورية مجففة بالتجميد في برطمانات زجاجية أنيقة.' },
    fr: { headquarters: 'Amsterdam, Pays-Bas', summary: 'Café instantané lyophilisé aromatique en bocaux de verre.' },
    es: { headquarters: 'Ámsterdam, Países Bajos', summary: 'Café soluble liofilizado aromático en frascos de vidrio.' },
    de: { headquarters: 'Amsterdam, Niederlande', summary: 'Aromatischer gefriergetrockneter Instantkaffee in Apothekergläsern.' },
  },
  'davidoff-cafe': {
    ar: { headquarters: 'بازل، سويسرا', summary: 'خلطات فاخرة فورية وحبوب كاملة من أرابيكا أمريكا الوسطى والجنوبية.' },
    fr: { headquarters: 'Bâle, Suisse', summary: 'Assemblages de luxe solubles et en grains d’Arabica des Amériques.' },
    es: { headquarters: 'Basilea, Suiza', summary: 'Mezclas de lujo solubles y en grano con Arábica de América.' },
    de: { headquarters: 'Basel, Schweiz', summary: 'Luxus-Instant- und Bohnenmischungen aus amerikanischem Arabica.' },
  },
  delonghi: {
    ar: { headquarters: 'تريفيزو، إيطاليا', summary: 'آلات إسبريسو أوتوماتيكية وبمضخة للمنزل والمكاتب.' },
    fr: { headquarters: 'Trévise, Italie', summary: 'Machines expresso automatiques et à pompe pour maison et bureau.' },
    es: { headquarters: 'Treviso, Italia', summary: 'Cafeteras expresso automáticas y de bomba para hogar y oficina.' },
    de: { headquarters: 'Treviso, Italien', summary: 'Kaffeevollautomaten und Siebträger für Zuhause und Büro.' },
  },
  jura: {
    ar: { headquarters: 'نيدربوخسيتن، سويسرا', summary: 'آلات إسبريسو سويسرية الهندسة من الحبة إلى الكوب.' },
    fr: { headquarters: 'Niederbuchsiten, Suisse', summary: 'Machines à café automatiques d’ingénierie suisse.' },
    es: { headquarters: 'Niederbuchsiten, Suiza', summary: 'Cafeteras superautomáticas de ingeniería suiza.' },
    de: { headquarters: 'Niederbuchsiten, Schweiz', summary: 'Schweizer Kaffeevollautomaten höchster Präzision.' },
  },
  'breville-sage': {
    ar: { headquarters: 'سيدني، أستراليا', summary: 'آلات إسبريسو بتحكم PID ومطاحن مدمجة للمحترفين في المنزل.' },
    fr: { headquarters: 'Sydney, Australie', summary: 'Machines expresso à contrôle PID et broyeurs intégrés.' },
    es: { headquarters: 'Sídney, Australia', summary: 'Máquinas espresso con control PID y molinillos integrados.' },
    de: { headquarters: 'Sydney, Australien', summary: 'PID-geregelte Prosumer-Espressomaschinen mit integriertem Mahlwerk.' },
  },
  gaggia: {
    ar: { headquarters: 'ميلانو، إيطاليا', summary: 'مبتكر آلة الإسبريسو الحديثة ذات الكريما بالضغط العالي.' },
    fr: { headquarters: 'Milan, Italie', summary: 'Inventeur de la machine expresso moderne à crema haute pression.' },
    es: { headquarters: 'Milán, Italia', summary: 'Inventor de la cafetera espresso moderna de alta presión.' },
    de: { headquarters: 'Mailand, Italien', summary: 'Erfinder der modernen Hochdruck-Crema-Espressomaschine.' },
  },
  saeco: {
    ar: { headquarters: 'غاجو مونتانو، إيطاليا', summary: 'أنظمة إسبريسو إيطالية أوتوماتيكية وتجارية.' },
    fr: { headquarters: 'Gaggio Montano, Italie', summary: 'Systèmes italiens de café automatique et commercial.' },
    es: { headquarters: 'Gaggio Montano, Italia', summary: 'Sistemas italianos automáticos y comerciales de café.' },
    de: { headquarters: 'Gaggio Montano, Italien', summary: 'Italienische Vollautomaten und gewerbliche Kaffeesysteme.' },
  },
  philips: {
    ar: { headquarters: 'أمستردام، هولندا', summary: 'آلات إسبريسو منزلية بأنظمة LatteGo وفلاتر AquaClean.' },
    fr: { headquarters: 'Amsterdam, Pays-Bas', summary: 'Machines expresso domestiques et systèmes LatteGo / AquaClean.' },
    es: { headquarters: 'Ámsterdam, Países Bajos', summary: 'Cafeteras espresso domésticas con LatteGo y filtros AquaClean.' },
    de: { headquarters: 'Amsterdam, Niederlande', summary: 'Haushalts-Vollautomaten mit LatteGo und AquaClean-System.' },
  },
  krups: {
    ar: { headquarters: 'زولينغن، ألمانيا', summary: 'صانعات قهوة ومطاحن دقيقة للاستخدام المنزلي.' },
    fr: { headquarters: 'Solingen, Allemagne', summary: 'Cafetières et moulins de précision pour la maison.' },
    es: { headquarters: 'Solingen, Alemania', summary: 'Cafeteras y molinos de precisión para uso doméstico.' },
    de: { headquarters: 'Solingen, Deutschland', summary: 'Präzise Haushaltskaffeemaschinen und Mühlen.' },
  },
  siemens: {
    ar: { headquarters: 'ميونخ، ألمانيا', summary: 'أنظمة قهوة ذكية مدمجة ومستقلة من الحبة إلى الكوب.' },
    fr: { headquarters: 'Munich, Allemagne', summary: 'Systèmes connectés encastrables et pose libre grain à tasse.' },
    es: { headquarters: 'Múnich, Alemania', summary: 'Cafeteras superautomáticas conectadas integrables y de libre instalación.' },
    de: { headquarters: 'München, Deutschland', summary: 'Vernetzte Einbau- und Stand-Kaffeevollautomaten.' },
  },
  bosch: {
    ar: { headquarters: 'غيرلينغن، ألمانيا', summary: 'آلات إسبريسو أوتوماتيكية وكبسولات ألمانية الصنع.' },
    fr: { headquarters: 'Gerlingen, Allemagne', summary: 'Machines expresso automatiques et systèmes à dosettes.' },
    es: { headquarters: 'Gerlingen, Alemania', summary: 'Cafeteras alemanas automáticas y de cápsulas.' },
    de: { headquarters: 'Gerlingen, Deutschland', summary: 'Deutsche Haushalts-Vollautomaten und Kapselbrüher.' },
  },
  'la-marzocco': {
    ar: { headquarters: 'فلورنسا، إيطاليا', summary: 'المرجع الفلورنسي لآلات الإسبريسو التجارية متعددة المجموعات.' },
    fr: { headquarters: 'Florence, Italie', summary: 'Référence florentine pour machines expresso multi-groupes.' },
    es: { headquarters: 'Florencia, Italia', summary: 'Referente florentino en máquinas espresso comerciales multigrupo.' },
    de: { headquarters: 'Florenz, Italien', summary: 'Florentiner Maßstab für mehrgruppige Gewerbe-Espressomaschinen.' },
  },
  'nuova-simonelli': {
    ar: { headquarters: 'بيلفورتي ديل كينتي، إيطاليا', summary: 'آلات إسبريسو تجارية ومطاحن وزنية دقيقة.' },
    fr: { headquarters: 'Belforte del Chienti, Italie', summary: 'Machines expresso commerciales et moulins gravimétriques.' },
    es: { headquarters: 'Belforte del Chienti, Italia', summary: 'Máquinas espresso comerciales y molinos gravimétricos.' },
    de: { headquarters: 'Belforte del Chienti, Italien', summary: 'Gewerbliche Espressomaschinen und gravimetrische Mühlen.' },
  },
  rancilio: {
    ar: { headquarters: 'بارابياغو، إيطاليا', summary: 'آلات إسبريسو منزلية وتجارية بغلايات نحاسية ثقيلة.' },
    fr: { headquarters: 'Parabiago, Italie', summary: 'Machines robustes à chaudière laiton pour maison et pros.' },
    es: { headquarters: 'Parabiago, Italia', summary: 'Máquinas robustas con caldera de latón para hogar y comercio.' },
    de: { headquarters: 'Parabiago, Italien', summary: 'Robuste Messingkessel-Espressomaschinen für Zuhause & Gastronomie.' },
  },
  'rocket-espresso': {
    ar: { headquarters: 'ميلانو، إيطاليا', summary: 'آلات E61 مجمعة يدوياً من الفولاذ المقاوم للصدأ.' },
    fr: { headquarters: 'Milan, Italie', summary: 'Machines E61 en inox assemblées à la main à échangeur et double chaudière.' },
    es: { headquarters: 'Milán, Italia', summary: 'Máquinas E61 de acero inoxidable ensambladas a mano.' },
    de: { headquarters: 'Mailand, Italien', summary: 'Handgefertigte E61 Wärmetauscher- und Dualboilermaschinen aus Edelstahl.' },
  },
  ecm: {
    ar: { headquarters: 'هايدلبرغ، ألمانيا', summary: 'آلات إسبريسو ألمانية الهندسة بمجموعة E61.' },
    fr: { headquarters: 'Heidelberg, Allemagne', summary: 'Machines expresso E61 prosumer de conception allemande.' },
    es: { headquarters: 'Heidelberg, Alemania', summary: 'Máquinas espresso E61 de ingeniería alemana.' },
    de: { headquarters: 'Heidelberg, Deutschland', summary: 'E61 Prosumer-Espressomaschinen aus deutscher Entwicklung.' },
  },
  'victoria-arduino': {
    ar: { headquarters: 'بيلفورتي ديل كينتي، إيطاليا', summary: 'آلات إسبريسو تجارية بمستوى البطولات ومطاحن متحكم بحرارتها.' },
    fr: { headquarters: 'Belforte del Chienti, Italie', summary: 'Machines de compétition et moulins à température régulée.' },
    es: { headquarters: 'Belforte del Chienti, Italia', summary: 'Máquinas de competición y molinos con control térmico.' },
    de: { headquarters: 'Belforte del Chienti, Italien', summary: 'Wettkampf-Espressomaschinen und temperaturgesteuerte Mühlen.' },
  },
  mahlkonig: {
    ar: { headquarters: 'هامبورغ، ألمانيا', summary: 'المعيار التجاري لمطاحن التروس المسطحة للإسبريسو والفلتر.' },
    fr: { headquarters: 'Hambourg, Allemagne', summary: 'Référence commerciale des moulins à meules plates expresso et filtre.' },
    es: { headquarters: 'Hamburgo, Alemania', summary: 'Referencia comercial en molinos de muelas planas para espresso y filtro.' },
    de: { headquarters: 'Hamburg, Deutschland', summary: 'Gewerbliche Referenz für Scheibenmühlen für Espresso & Filter.' },
  },
  eureka: {
    ar: { headquarters: 'فلورنسا، إيطاليا', summary: 'مطاحن إسبريسو وتقطير ميكرومترية لا نهائية الضبط.' },
    fr: { headquarters: 'Florence, Italie', summary: 'Moulins micrométriques continus pour expresso et filtre.' },
    es: { headquarters: 'Florencia, Italia', summary: 'Molinos micrométricos sin pasos para espresso y filtro.' },
    de: { headquarters: 'Florenz, Italien', summary: 'Stufenlose mikrometrische Espresso- und Brühmühlen.' },
  },
  baratza: {
    ar: { headquarters: 'بيلفيو، الولايات المتحدة', summary: 'مطاحن تروس قابلة للصيانة للمنزل والمقهى.' },
    fr: { headquarters: 'Bellevue, États-Unis', summary: 'Moulins à meules réparables pour maison et café.' },
    es: { headquarters: 'Bellevue, EE. UU.', summary: 'Molinos de muelas reparables para hogar y cafetería.' },
    de: { headquarters: 'Bellevue, USA', summary: 'Reparaturfreundliche Kegel- und Scheibenmühlen für Zuhause & Café.' },
  },
  mazzer: {
    ar: { headquarters: 'غارديجانو، إيطاليا', summary: 'مطاحن إسبريسو تجارية وتروس دقيقة التصنيع.' },
    fr: { headquarters: 'Gardigiano, Italie', summary: 'Moulins commerciaux et meules usinées de haute précision.' },
    es: { headquarters: 'Gardigiano, Italia', summary: 'Molinos comerciales y muelas mecanizadas de alta precisión.' },
    de: { headquarters: 'Gardigiano, Italien', summary: 'Präzisionsgefertigte Gewerbemühlen und Mahlscheiben.' },
  },
  fiorenzato: {
    ar: { headquarters: 'سانتا ماريا دي سالا، إيطاليا', summary: 'مطاحن فورية إيطالية للمقاهي والاستخدام الاحترافي.' },
    fr: { headquarters: 'Santa Maria di Sala, Italie', summary: 'Moulins italiens à la demande professionnels et prosumer.' },
    es: { headquarters: 'Santa Maria di Sala, Italia', summary: 'Molinos italianos on-demand comerciales y prosumidor.' },
    de: { headquarters: 'Santa Maria di Sala, Italien', summary: 'Italienische On-Demand-Gewerbe- und Prosumermühlen.' },
  },
  bunn: {
    ar: { headquarters: 'سبرينغفيلد، الولايات المتحدة', summary: 'آلات تحضير الدفعات التجارية عالية السعة والموزعات الحرارية.' },
    fr: { headquarters: 'Springfield, États-Unis', summary: 'Percolateurs commerciaux grand volume et distributeurs isothermes.' },
    es: { headquarters: 'Springfield, EE. UU.', summary: 'Cafeteras comerciales de gran volumen y termos dispensadores.' },
    de: { headquarters: 'Springfield, USA', summary: 'Hochleistungs-Mengenbrüher und gewerbliche Thermospender.' },
  },
  franke: {
    ar: { headquarters: 'آربورغ، سويسرا', summary: 'أنظمة قهوة سوبر أوتوماتيك تجارية عالية الإنتاجية.' },
    fr: { headquarters: 'Aarburg, Suisse', summary: 'Systèmes super-automatiques commerciaux à haut débit.' },
    es: { headquarters: 'Aarburg, Suiza', summary: 'Sistemas superautomáticos comerciales de alto rendimiento.' },
    de: { headquarters: 'Aarburg, Schweiz', summary: 'Leistungsstarke gewerbliche Kaffeevollautomaten.' },
  },
  wmf: {
    ar: { headquarters: 'غايسلينغن، ألمانيا', summary: 'آلات قهوة تجارية ألمانية لقطاعي الضيافة والمكاتب.' },
    fr: { headquarters: 'Geislingen, Allemagne', summary: 'Machines à café commerciales allemandes pour hôtellerie et bureaux.' },
    es: { headquarters: 'Geislingen, Alemania', summary: 'Máquinas comerciales alemanas para hostelería y oficinas.' },
    de: { headquarters: 'Geislingen, Deutschland', summary: 'Deutsche Gewerbekaffeemaschinen für Gastronomie und Büros.' },
  },
  faema: {
    ar: { headquarters: 'بيناسكو، إيطاليا', summary: 'مبتكر مجموعة الإسبريسو الأيقونية E61 ذات التدوير الحراري عام 1961.' },
    fr: { headquarters: 'Binasco, Italie', summary: 'Créateur du légendaire groupe thermosiphon E61 de 1961.' },
    es: { headquarters: 'Binasco, Italia', summary: 'Creador del icónico grupo termosifón E61 de 1961.' },
    de: { headquarters: 'Binasco, Italien', summary: 'Schöpfer der legendären E61-Thermosiphon-Brühgruppe von 1961.' },
  },
};

export const ORIGIN_TRANSLATIONS: Record<
  string,
  Record<Lang4, { harvestWindow: string; productionCharacteristics: string }>
> = {
  brazil: {
    ar: {
      harvestWindow: 'مايو – سبتمبر',
      productionCharacteristics: 'أكبر منتج عالمياً؛ المعالجة الطبيعية والمجففة جزئياً تعطي قواعد إسبريسو بندقية وشوكولاتية منخفضة الحموضة.',
    },
    fr: {
      harvestWindow: 'Mai – Septembre',
      productionCharacteristics: 'Premier producteur mondial ; traitements naturel et pulped-natural offrant des bases expresso noisette et chocolatées.',
    },
    es: {
      harvestWindow: 'Mayo – Septiembre',
      productionCharacteristics: 'Mayor productor mundial; procesos naturales y pulped-natural con notas a frutos secos, chocolate y baja acidez.',
    },
    de: {
      harvestWindow: 'Mai – September',
      productionCharacteristics: 'Größter Produzent weltweit; Natural- und Pulped-Natural-Aufbereitung für nussige, schokoladige Espressobasen.',
    },
  },
  colombia: {
    ar: {
      harvestWindow: 'على مدار العام (الرئيسي: أكتوبر-ديسمبر، ميتاكا: أبريل-يونيو)',
      productionCharacteristics: 'أرابيكا مغسولة عالية الارتفاع مشهورة بحلاوة الكراميل وحموضة الحمضيات وقوام متوازن نقي.',
    },
    fr: {
      harvestWindow: 'Toute l’année (Principale : oct.–déc., Mitaca : avr.–juin)',
      productionCharacteristics: 'Arabica lavé de haute altitude reconnu pour sa douceur caramel, son acidité d’agrumes et son équilibre.',
    },
    es: {
      harvestWindow: 'Todo el año (Principal: oct–dic, Mitaca: abr–jun)',
      productionCharacteristics: 'Arábica lavado de altura célebre por su dulzor a caramelo, acidez cítrica y cuerpo limpio equilibrado.',
    },
    de: {
      harvestWindow: 'Ganzjährig (Haupternte: Okt–Dez, Mitaca: Apr–Jun)',
      productionCharacteristics: 'Gewaschener Hochland-Arabica mit Karamellsüße, Zitrusfrische und ausgewogenem Körper.',
    },
  },
  ethiopia: {
    ar: {
      harvestWindow: 'نوفمبر – فبراير',
      productionCharacteristics: 'مهد الأرابيكا؛ نكهات الياسمين والبرغموت في المعالجة المغسولة وروائح التوت البري في المجفف بالشمس.',
    },
    fr: {
      harvestWindow: 'Novembre – Février',
      productionCharacteristics: 'Berceau de l’Arabica ; profils floraux jasmin/bergamote en lavé et arômes de baies en naturel séché au soleil.',
    },
    es: {
      harvestWindow: 'Noviembre – Febrero',
      productionCharacteristics: 'Cuna del Arábica; perfiles florales de jazmín/bergamota en lavado y frutos rojos intensos en natural.',
    },
    de: {
      harvestWindow: 'November – Februar',
      productionCharacteristics: 'Ursprungsland des Arabica; florale Jasmin-/Bergamotte-Noten gewaschen und Beerenaromen sonnengetrocknet.',
    },
  },
  vietnam: {
    ar: {
      harvestWindow: 'نوفمبر – يناير',
      productionCharacteristics: 'أكبر منتج للروبوستا عالمياً إلى جانب أرابيكا دالات المرتفعة؛ كريما كثيفة وقوام كاكاو داكن.',
    },
    fr: {
      harvestWindow: 'Novembre – Janvier',
      productionCharacteristics: 'Leader mondial du Robusta et Arabica d’altitude de Dalat ; crema épaisse et corps cacao intense.',
    },
    es: {
      harvestWindow: 'Noviembre – Enero',
      productionCharacteristics: 'Primer productor mundial de Robusta junto a Arábica de altura en Dalat; crema espesa y cacao oscuro.',
    },
    de: {
      harvestWindow: 'November – Januar',
      productionCharacteristics: 'Weltmarktführer bei Robusta neben Hochland-Arabica aus Dalat; dichte Crema und dunkler Kakaokörper.',
    },
  },
  indonesia: {
    ar: {
      harvestWindow: 'مايو – نوفمبر',
      productionCharacteristics: 'معالجة Giling Basah تمنح قواماً شبيهاً بالشراب وتوابل الأرز والشوكولاتة الداكنة.',
    },
    fr: {
      harvestWindow: 'Mai – Novembre',
      productionCharacteristics: 'Lots semi-lavés (Giling Basah) offrant une texture sirupeuse, épices de cèdre et chocolat noir.',
    },
    es: {
      harvestWindow: 'Mayo – Noviembre',
      productionCharacteristics: 'Lotes semi-lavados (Giling Basah) de textura almibarada, cedro especiado y chocolate negro.',
    },
    de: {
      harvestWindow: 'Mai – November',
      productionCharacteristics: 'Wet-Hulled (Giling Basah) Partien mit sirupartigem Mundgefühl, Zedernwürze und dunkler Schokolade.',
    },
  },
  honduras: {
    ar: {
      harvestWindow: 'ديسمبر – أبريل',
      productionCharacteristics: 'أكبر مصدّر لأرابيكا في أمريكا الوسطى؛ فواكه استوائية حلوة وكاكاو ونفحات الفاكهة ذات النواة.',
    },
    fr: {
      harvestWindow: 'Décembre – Avril',
      productionCharacteristics: 'Premier exportateur d’Arabica d’Amérique centrale ; fruits tropicaux doux, cacao et fruits à noyau.',
    },
    es: {
      harvestWindow: 'Diciembre – Abril',
      productionCharacteristics: 'Principal exportador de Arábica de Centroamérica; fruta tropical dulce, cacao y fruta de hueso.',
    },
    de: {
      harvestWindow: 'Dezember – April',
      productionCharacteristics: 'Größter Arabica-Exporteur Mittelamerikas; süße Tropenfrucht, Kakao und Steinobstnoten.',
    },
  },
  guatemala: {
    ar: {
      harvestWindow: 'ديسمبر – أبريل',
      productionCharacteristics: 'التربة البركانية تنتج شوكولاتة متماسكة وتفاحاً متبلاً وحموضة ماليك منعشة.',
    },
    fr: {
      harvestWindow: 'Décembre – Avril',
      productionCharacteristics: 'Les sols volcaniques donnent un chocolat structuré, pomme épicée et acidité malique vive.',
    },
    es: {
      harvestWindow: 'Diciembre – Abril',
      productionCharacteristics: 'Suelos volcánicos que aportan chocolate estructurado, manzana especiada y acidez málica viva.',
    },
    de: {
      harvestWindow: 'Dezember – April',
      productionCharacteristics: 'Vulkanböden liefern strukturierte Schokolade, gewürzten Apfel und knackige Apfelsäure.',
    },
  },
  peru: {
    ar: {
      harvestWindow: 'مايو – سبتمبر',
      productionCharacteristics: 'تركيز تعاوني قوي على أرابيكا الأنديز العضوية المعتمدة بحلاوة زهرية ولوز لطيف.',
    },
    fr: {
      harvestWindow: 'Mai – Septembre',
      productionCharacteristics: 'Forte tradition coopérative d’Arabica andin biologique certifié aux notes florales et d’amande.',
    },
    es: {
      harvestWindow: 'Mayo – Septiembre',
      productionCharacteristics: 'Fuerte enfoque cooperativo en Arábica andino orgánico certificado con notas florales y almendra.',
    },
    de: {
      harvestWindow: 'Mai – September',
      productionCharacteristics: 'Starker Genossenschaftsfokus auf zertifizierten Bio-Anden-Arabica mit milder Blüten- und Mandelsüße.',
    },
  },
  mexico: {
    ar: {
      harvestWindow: 'نوفمبر – مارس',
      productionCharacteristics: 'قهوة جبلية مزروعة في الظل بنكهة شوكولاتة الحليب والبندق المحمص وحمضيات خفيفة.',
    },
    fr: {
      harvestWindow: 'Novembre – Mars',
      productionCharacteristics: 'Café de montagne cultivé sous ombrage au chocolat au lait, noisette grillée et agrumes légers.',
    },
    es: {
      harvestWindow: 'Noviembre – Marzo',
      productionCharacteristics: 'Café de montaña bajo sombra con notas a chocolate con leche, avellana tostada y cítricos suaves.',
    },
    de: {
      harvestWindow: 'November – März',
      productionCharacteristics: 'Schattengewachsener Bergkaffee mit Vollmilchschokolade, gerösteter Haselnuss und leichter Zitrusnote.',
    },
  },
  'costa-rica': {
    ar: {
      harvestWindow: 'نوفمبر – مارس',
      productionCharacteristics: 'رائدة في المعالجة العسلية واللاهوائية؛ حلاوة عسلية نقية ويوسفي ساطع.',
    },
    fr: {
      harvestWindow: 'Novembre – Mars',
      productionCharacteristics: 'Pionnier des procédés honey et anaérobies en micro-stations ; douceur miellée et mandarine.',
    },
    es: {
      harvestWindow: 'Noviembre – Marzo',
      productionCharacteristics: 'Pionero en procesos honey y anaeróbicos de micro-beneficio; dulzor a miel y mandarina brillante.',
    },
    de: {
      harvestWindow: 'November – März',
      productionCharacteristics: 'Vorreiter bei Honey- und anaeroben Micro-Mill-Verfahren; reine Honigsüße und Mandarine.',
    },
  },
  nicaragua: {
    ar: {
      harvestWindow: 'ديسمبر – مارس',
      productionCharacteristics: 'قوام كريمي متوازن مع حبيبات الكاكاو والمكسرات المحمصة وفواكه البساتين اللطيفة.',
    },
    fr: {
      harvestWindow: 'Décembre – Mars',
      productionCharacteristics: 'Corps crémeux équilibré aux notes de grué de cacao, noix grillées et fruits du verger.',
    },
    es: {
      harvestWindow: 'Diciembre – Marzo',
      productionCharacteristics: 'Cuerpo cremoso equilibrado con nibs de cacao, nuez tostada y suave fruta de huerta.',
    },
    de: {
      harvestWindow: 'Dezember – März',
      productionCharacteristics: 'Ausgewogener cremiger Körper mit Kakaonibs, gerösteter Nuss und mildem Obst.',
    },
  },
  kenya: {
    ar: {
      harvestWindow: 'أكتوبر – ديسمبر (الرئيسي)، يونيو – أغسطس (الثانوي)',
      productionCharacteristics: 'قهوة مغسولة بالتخمير المزدوج مشهورة بالكشمش الأسود والجريب فروت الأحمر وحموضة نابضة.',
    },
    fr: {
      harvestWindow: 'Octobre – Décembre (Principale), Juin – Août',
      productionCharacteristics: 'Cafés lavés à double fermentation réputés pour cassis, pamplemousse rose et acidité éclatante.',
    },
    es: {
      harvestWindow: 'Octubre – Diciembre (Principal), Junio – Agosto',
      productionCharacteristics: 'Cafés lavados de doble fermentación célebres por grosella negra, pomelo rosa y acidez vibrante.',
    },
    de: {
      harvestWindow: 'Oktober – Dezember (Haupt), Juni – August (Zwischenernte)',
      productionCharacteristics: 'Doppelt fermentierte gewaschene Kaffees mit schwarzer Johannisbeere, Grapefruit und lebendiger Säure.',
    },
  },
  uganda: {
    ar: {
      harvestWindow: 'أكتوبر – فبراير',
      productionCharacteristics: 'تجمع بين أرابيكا بوغيسو المغسولة عالية الارتفاع وروبوستا مختصة معالجة رطباً.',
    },
    fr: {
      harvestWindow: 'Octobre – Février',
      productionCharacteristics: 'Arabica Bugisu lavé d’altitude et Robusta lavé de qualité supérieure.',
    },
    es: {
      harvestWindow: 'Octubre – Febrero',
      productionCharacteristics: 'Tanto Arábica Bugisu lavado de gran altitud como Robusta lavado de especialidad.',
    },
    de: {
      harvestWindow: 'Oktober – Februar',
      productionCharacteristics: 'Sowohl gewaschener Hochland-Bugisu-Arabica als auch Spezialitäten-Nass-Robusta.',
    },
  },
  tanzania: {
    ar: {
      harvestWindow: 'يوليو – ديسمبر',
      productionCharacteristics: 'مشهورة بحبوب كليمنجارو بيبيري الساطعة بنكهات التوت الداكن والسكر البني.',
    },
    fr: {
      harvestWindow: 'Juillet – Décembre',
      productionCharacteristics: 'Réputée pour ses sélections Kilimandjaro Peaberry aux notes de baies noires et sucre brun.',
    },
    es: {
      harvestWindow: 'Julio – Diciembre',
      productionCharacteristics: 'Reconocida por sus selecciones Kilimanjaro Peaberry con notas de frutos negros y azúcar moreno.',
    },
    de: {
      harvestWindow: 'Juli – Dezember',
      productionCharacteristics: 'Bekannt für helle Kilimanjaro Peaberry Selektionen mit dunkler Beere und braunem Zucker.',
    },
  },
  rwanda: {
    ar: {
      harvestWindow: 'مارس – يوليو',
      productionCharacteristics: 'محاصيل بوربون أحمر مغسولة حريرية تقدم الشاي الأسود والبرتقال الأحمر والعسل المتبل.',
    },
    fr: {
      harvestWindow: 'Mars – Juillet',
      productionCharacteristics: 'Lots Red Bourbon lavés soyeux offrant thé noir, orange sanguine et miel épicé.',
    },
    es: {
      harvestWindow: 'Marzo – Julio',
      productionCharacteristics: 'Lotes Red Bourbon lavados sedosos con té negro, naranja sanguina y miel especiada.',
    },
    de: {
      harvestWindow: 'März – Juli',
      productionCharacteristics: 'Seidige gewaschene Red-Bourbon-Lots mit Schwarztee, Blutorange und gewürzter Honigklarheit.',
    },
  },
  india: {
    ar: {
      harvestWindow: 'نوفمبر – مارس',
      productionCharacteristics: 'مزروعة تحت ظلال التوابل ومشهورة بقهوة مالابار الموسمية منخفضة الحموضة وغنية الكريما.',
    },
    fr: {
      harvestWindow: 'Novembre – Mars',
      productionCharacteristics: 'Cultivée sous canopée d’épices et célèbre pour le Monsooned Malabar à forte crema et faible acidité.',
    },
    es: {
      harvestWindow: 'Noviembre – Marzo',
      productionCharacteristics: 'Cultivado bajo sombra de especias y famoso por el Monsooned Malabar de baja acidez y crema densa.',
    },
    de: {
      harvestWindow: 'November – März',
      productionCharacteristics: 'Unter Gewürzbäumen im Schatten gewachsen, berühmt für säurearmen Monsooned Malabar mit dichter Crema.',
    },
  },
  yemen: {
    ar: {
      harvestWindow: 'أكتوبر – يناير',
      productionCharacteristics: 'محاصيل مدرجات قديمة مجففة تمنح تيناً مجففاً وتوابل الهيل وعمق الكاكاو الداكن.',
    },
    fr: {
      harvestWindow: 'Octobre – Janvier',
      productionCharacteristics: 'Lots anciens en terrasses séchés par voie sèche offrant figue séchée, cardamome et cacao noir.',
    },
    es: {
      harvestWindow: 'Octubre – Enero',
      productionCharacteristics: 'Antiguos lotes secos en terrazas con notas a higo seco, cardamomo y cacao complejo.',
    },
    de: {
      harvestWindow: 'Oktober – Januar',
      productionCharacteristics: 'Antike Terrassenlagen, trocken aufbereitet mit getrockneter Feige, Kardamom und dunklem Kakao.',
    },
  },
  panama: {
    ar: {
      harvestWindow: 'ديسمبر – مارس',
      productionCharacteristics: 'مزارع مناخية دقيقة تنتج جيشا بدرجة المسابقات بنقاء زهر الياسمين والخوخ الأبيض.',
    },
    fr: {
      harvestWindow: 'Décembre – Mars',
      productionCharacteristics: 'Micro-terroirs produisant le célèbre Geisha de compétition aux notes de jasmin et pêche blanche.',
    },
    es: {
      harvestWindow: 'Diciembre – Marzo',
      productionCharacteristics: 'Fincas de microclima que producen Geisha de competición con flor de jazmín y melocotón blanco.',
    },
    de: {
      harvestWindow: 'Dezember – März',
      productionCharacteristics: 'Mikroklima-Farmen für preisgekrönten Geisha mit Jasminblüte und weißem Pfirsich.',
    },
  },
  'el-salvador': {
    ar: {
      harvestWindow: 'ديسمبر – مارس',
      productionCharacteristics: 'منحدرات بركانية مشهورة بسلالة باكاميرا كبيرة الحبة والبوربون العسلي الحريري.',
    },
    fr: {
      harvestWindow: 'Décembre – Mars',
      productionCharacteristics: 'Pentes volcaniques célèbres pour le grand Pacamara et le Bourbon traité au miel.',
    },
    es: {
      harvestWindow: 'Diciembre – Marzo',
      productionCharacteristics: 'Laderas volcánicas famosas por su Pacamara de grano grande y Bourbon proceso miel.',
    },
    de: {
      harvestWindow: 'Dezember – März',
      productionCharacteristics: 'Vulkanhänge berühmt für großbohnigen Pacamara und seidigen Honey-Bourbon.',
    },
  },
};
