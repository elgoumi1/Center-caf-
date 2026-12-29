import { CoreLocale, Locale } from '../types/marketplace';
import { BlogArticleSection, COFFEE_BLOG_ARTICLES, CoffeeBlogArticle } from '../data/coffeeBlog';

type Lang4 = Exclude<CoreLocale, 'en'>;

export interface LocalizedBlogEntry {
  category: string;
  title: string;
  excerpt: string;
  publishedDate: string;
  authorRole: string;
  keyTakeaways: string[];
  sections: BlogArticleSection[];
}

export const BLOG_TRANSLATIONS: Record<string, Record<Lang4, LocalizedBlogEntry>> = {
  'commercial-espresso-machine-buying-guide': {
    ar: {
      category: 'دليل المعدات',
      title: 'دليل شراء آلات الإسبريسو التجارية: الغلايات، المجموعات وتحديد حجم المقهى',
      excerpt:
        'اختر نظام الغلايات وعدد المجموعات والحمل الكهربائي وتنقية المياه بما يناسب حجم الطلب اليومي لضمان استقرار حراري صلب في ساعات الذروة.',
      publishedDate: '18 ديسمبر 2026',
      authorRole: 'مكتب الاستشارات التقنية والمعدات',
      keyTakeaways: [
        'طابق عدد المجموعات مع ذروة الساعة: مجموعة واحدة حتى 120 مشروباً يومياً، مجموعتان لـ 150–400، وثلاث مجموعات لأكثر من 450 مشروباً.',
        'أنظمة الغلايات المتعددة PID تمنع هبوط الحرارة عند استخلاص قهوتين وتبخير الحليب في الوقت نفسه.',
        'خطط لنظام تنقية مياه بمعادن متوازنة قبل التركيب؛ التكلس يسبب أكثر من 70% من أعطال الغلايات التجارية.',
      ],
      sections: [
        {
          heading: '1. مواءمة عدد مجموعات التحضير مع ذروة الطلب',
          paragraphs: [
            'شراء آلة ثلاثية المجموعات لمقهى بوتيك صغير يهدر الكهرباء والمساحة، بينما آلة صغيرة في موقع مزدحم تخلق طوابير انتظار طويلة. احسب بناءً على أكثر 60 دقيقة ازدحاماً في اليوم.',
            'للعربات المتنقلة وغرف التذوق تقدم آلة تجارية بمجموعة واحدة مع مضخة دورانية أداءً احترافياً في مساحة مدمجة، بينما تعتمد معظم المقاهي المختصة على آلة بمجموعتين وارتفاع كوب عالٍ.',
          ],
          bullets: [
            'مجموعة واحدة تجارية: عرض 45–60 سم · 2.2–2.8 كيلوواط · مثالية للمقاهي الصغيرة والضيافة المتنقلة.',
            'مجموعتان احترافية: عرض 70–78 سم · 3.5–4.8 كيلوواط · المعيار الذهبي للمقاهي المختصة.',
            'ثلاث مجموعات كثيفة: عرض 95–105 سم · 5.5–7.5 كيلوواط · لمحطات المطار والمقاهي عالية الكثافة.',
          ],
        },
        {
          heading: '2. المبادل الحراري مقابل الغلاية المزدوجة والغلايات المتعددة PID',
          paragraphs: [
            'تمرر آلات المبادل الحراري ماء الاستخلاص داخل أنبوب يمر عبر غلاية البخار، وتتفوق في خلطات الإسبريسو الإيطالية التقليدية.',
            'تخصص آلات الغلايات المتعددة PID غلاية دقيقة مستقلة لكل مجموعة مع غلاية بخار منفصلة، ما يسمح بتحضير قهوة إثيوبية على 93.5°م وخلطة برازيلية على 91.5°م في اللحظة نفسها.',
          ],
        },
        {
          heading: '3. قائمة السباكة والكهرباء وكيمياء المياه',
          paragraphs: [
            'تحقق من قاطع الكهرباء المناسب وخط مياه بصمام إغلاق 3/8 بوصة وتصريف أرضي سلس. تضمن نسبة أملاح متوازنة (50–75 ppm) حماية الصمامات وإبراز الحلاوة الطبيعية للفنجان.',
          ],
        },
      ],
    },
    fr: {
      category: 'Guide Équipement',
      title: 'Guide d’Achat Machine Expresso Pro : Chaudières, Groupes & Dimensionnement',
      excerpt:
        'Adaptez l’architecture thermique, le nombre de groupes, l’alimentation électrique et la filtration d’eau à votre volume réel aux heures de pointe.',
      publishedDate: '18 Décembre 2026',
      authorRole: 'Conseil Technique Équipements Café',
      keyTakeaways: [
        'Dimensionnez selon le débit de pointe : 1 groupe jusqu’à 120 tasses/jour, 2 groupes pour 150–400, 3 groupes au-delà de 450.',
        'Les architectures multi-chaudières PID suppriment les chutes de température en extraction et moussage simultanés.',
        'Intégrez une cartouche filtrante reminéralisante dès l’installation : le tartre cause plus de 70 % des pannes.',
      ],
      sections: [
        {
          heading: '1. Adapter le nombre de groupes au flux réel',
          paragraphs: [
            'Une machine surdimensionnée augmente inutilement la facture électrique, tandis qu’un châssis trop petit ralentit le service matinal. Basez votre choix sur votre heure la plus chargée.',
            'Les coffee shops de spécialité privilégient presque unanimement une 2 groupes tall-cup à pompe rotative pour gérer tasses hautes et débit continu.',
          ],
          bullets: [
            '1 Groupe Pro : 45–60 cm · 2,2–2,8 kW · Idéal corners et événements (<120 boissons/jour).',
            '2 Groupes Tall-Cup : 70–78 cm · 3,5–4,8 kW · Standard des coffee shops.',
            '3 Groupes Grand Débit : 95–105 cm · 5,5–7,5 kW (triphasé) · Zones à fort trafic.',
          ],
        },
        {
          heading: '2. Échangeur Thermique vs Multi-Chaudières PID',
          paragraphs: [
            'L’échangeur thermique reste robuste pour les mélanges italiens classiques, mais le multi-chaudières PID offre un contrôle au dixième de degré indépendant par groupe pour les origines de spécialité.',
          ],
        },
        {
          heading: '3. Raccordements et Qualité d’Eau',
          paragraphs: [
            'Vérifiez le disjoncteur dédié, l’arrivée d’eau 3/8 pouce avec vanne et l’évacuation gravitaire avant livraison. Visez 50 à 75 ppm TDS pour protéger les électrovannes.',
          ],
        },
      ],
    },
    es: {
      category: 'Guía de Equipos',
      title: 'Guía de Compra de Máquinas Espresso Comerciales: Calderas, Grupos y Capacidad',
      excerpt:
        'Elige la arquitectura de calderas, número de grupos, potencia eléctrica y filtración de agua según tu volumen real en horas pico.',
      publishedDate: '18 de Diciembre de 2026',
      authorRole: 'Asesoría Técnica HoReCa',
      keyTakeaways: [
        'Ajusta los grupos al volumen real: 1 grupo hasta 120 bebidas/día, 2 grupos para 150–400 y 3 grupos para más de 450.',
        'Las calderas múltiples PID eliminan caídas térmicas al vaporizar leche y extraer café simultáneamente.',
        'Instala filtración equilibrada desde el primer día: la cal provoca más del 70 % de las averías.',
      ],
      sections: [
        {
          heading: '1. Dimensionar Grupos según Hora Punta',
          paragraphs: [
            'Sobredimensionar consume energía innecesaria y quedarse corto genera colas. Calcula siempre sobre tu ventana de mayor demanda matinal.',
          ],
          bullets: [
            '1 Grupo Comercial: 45–60 cm · 2,2–2,8 kW · Barras boutique y eventos (<120/día).',
            '2 Grupos Tall-Cup: 70–78 cm · 3,5–4,8 kW · Estándar en cafeterías de especialidad.',
            '3 Grupos Alto Volumen: 95–105 cm · 5,5–7,5 kW · Estaciones con varios baristas.',
          ],
        },
        {
          heading: '2. Intercambiador de Calor frente a Multicaldera PID',
          paragraphs: [
            'Cada grupo independiente con PID permite trabajar un lavado etíope a 93,5°C y un espresso clásico brasileño a 91,5°C al mismo tiempo.',
          ],
        },
        {
          heading: '3. Preinstalación Hidráulica y Eléctrica',
          paragraphs: [
            'Asegura acometida dedicada, toma de agua de 3/8" y desagüe con pendiente continua junto a filtración de 50–75 ppm.',
          ],
        },
      ],
    },
    de: {
      category: 'Geräte-Ratgeber',
      title: 'Gewerbe-Espressomaschinen Kaufberatung: Kessel, Brühgruppen & Café-Größe',
      excerpt:
        'Stimmen Sie Kesselarchitektur, Gruppenzahl, Stromanschluss und Wasseraufbereitung präzise auf Ihr Stoßzeitenvolumen ab.',
      publishedDate: '18. Dezember 2026',
      authorRole: 'Technische Gastronomie-Beratung',
      keyTakeaways: [
        'Brühgruppen nach Spitzenstunde planen: 1-gruppig bis 120 Getränke/Tag, 2-gruppig 150–400, 3-gruppig ab 450+.',
        'Multiboiler-PID-Systeme halten die Brühtemperatur auch bei parallelem Milchschäumen konstant.',
        'Entkalkungsfilter direkt mitinstallieren — Kalk verursacht über 70 % aller Serviceeinsätze.',
      ],
      sections: [
        {
          heading: '1. Brühgruppen passend zur Stoßzeit wählen',
          paragraphs: [
            'Eine 2-gruppige Tall-Cup-Maschine bildet den weltweiten Standard für Spezialitäten-Cafés, während 1-gruppige Rotationsmaschinen für Pop-ups und Bäckereien ideal sind.',
          ],
          bullets: [
            '1-Gruppig Gewerbe: 45–60 cm · 2,2–2,8 kW · Bis ca. 120 Tassen/Tag.',
            '2-Gruppig Tall-Cup: 70–78 cm · 3,5–4,8 kW · Standard für Spezialitäten-Cafés.',
            '3-Gruppig Hochfrequenz: 95–105 cm · 5,5–7,5 kW · Mehrere Baristas gleichzeitig.',
          ],
        },
        {
          heading: '2. Zweikreiser vs. Multiboiler-PID',
          paragraphs: [
            'Unabhängige Gruppenkessel ermöglichen unterschiedliche Temperaturen für helle und dunkle Röstungen nebeneinander.',
          ],
        },
        {
          heading: '3. Wasserchemie und Anschlüsse',
          paragraphs: [
            '50–75 ppm Mineralgehalt schützen Magnetventile und Kessel und bringen klare Süße in die Tasse.',
          ],
        },
      ],
    },
  },
  'grinder-dial-in-tips': {
    ar: {
      category: 'معايرة الباريستا',
      title: 'نصائح معايرة مطحنة الإسبريسو بدقة: التروس، نسب الجرعة وناتج الاستخلاص',
      excerpt:
        'روتين المعايرة الصباحي خطوة بخطوة: هندسة التروس المسطحة والمخروطية، معادلة 1:2، ومعالجة القنوات المائية.',
      publishedDate: '15 ديسمبر 2026',
      authorRole: 'خبير التحميص وجودة القهوة',
      keyTakeaways: [
        'عدّل متغيراً واحداً في كل تجربة: ثبّت وزن الجرعة الجافة أولاً ثم اضبط درجة الطحن للوصول إلى نسبة 1:2 خلال 26–31 ثانية.',
        'تخلص من 3–5 جم بعد كل تعديل في المطاحن ذات القادوس لتظهر النتيجة الجديدة في الفنجان التالي فوراً.',
        'نظف التروس أسبوعياً لإزالة زيوت القهوة المتراكمة ومنع المرارة القابضة.',
      ],
      sections: [
        {
          heading: '1. تثبيت نسبة الوصفة قبل تحريك قرص الطحن',
          paragraphs: [
            'تبدأ المعايرة الدقيقة بميزان بدقة 0.1 جم. اختر وزناً ثابتاً يناسب السلة (18–20 جم) واستهدف 36–40 جم سائلاً في الفنجان قبل تقييم الطعم.',
            'إذا سال الاستخلاص أسرع من 22 ثانية بطعم حامضي حاد، قم بتنعيم الطحن خطوة دقيقة؛ وإذا تباطأ فوق 35 ثانية بطعم دخاني مر، افتح التروس قليلاً.',
          ],
        },
        {
          heading: '2. التروس المسطحة مقابل التروس المخروطية',
          paragraphs: [
            'تمنح التروس المسطحة 64–83 مم وضوحاً عالياً للنكهات الزهرية والحمضية، بينما توفر التروس المخروطية قواماً كثيفاً متناغماً مع مشروبات الحليب.',
          ],
          bullets: [
            'حافظ على حرارة الطحن أقل من 45°م خلال الذروة لحماية الزيوت العطرية.',
            'استخدم أداة توزيع الإبر WDT قبل الكبس المعاير لاستخلاص متساوٍ.',
          ],
        },
      ],
    },
    fr: {
      category: 'Réglage Barista',
      title: 'Réglage Précis du Moulin Expresso : Meules, Ratios & Rendement d’Extraction',
      excerpt:
        'Routine matinale complète pour calibrer votre moulin : géométrie des meules, ratio 1:2, diagnostic de channeling et rétention.',
      publishedDate: '15 Décembre 2026',
      authorRole: 'Torréfacteur & Formateur Q',
      keyTakeaways: [
        'Ne modifiez qu’une variable à la fois : fixez la dose sèche puis ajustez la mouture pour obtenir 1:2 en 26–31 secondes.',
        'Purgez 3 à 5 g après chaque réglage sur moulin à trémie pour valider la nouvelle granularité.',
        'Nettoyez les meules chaque semaine pour éliminer les huiles rances.',
      ],
      sections: [
        {
          heading: '1. Verrouiller le ratio avant d’ajuster la finesse',
          paragraphs: [
            'Pesez 18 à 20 g en entrée et visez 36 à 40 g en tasse. Resserrez si le tirage file sous 22 secondes ; élargissez s’il dépasse 35 secondes.',
          ],
        },
        {
          heading: '2. Meules Plates vs Meules Coniques',
          paragraphs: [
            'Les meules plates de 64 à 83 mm subliment les origines florales, tandis que les coniques apportent une texture ronde pour cappuccinos et lattes.',
          ],
          bullets: [
            'Réduisez les grumeaux grâce au WDT avant un tassage horizontal calibré.',
            'Surveillez l’échauffement des meules lors des services rapides.',
          ],
        },
      ],
    },
    es: {
      category: 'Calibración Barista',
      title: 'Ajuste Preciso del Molino Espresso: Muelas, Ratios y Rendimiento',
      excerpt:
        'Rutina práctica de calibración matinal para dominar ratios 1:2, evitar canalización y sacar el máximo aroma de tus muelas.',
      publishedDate: '15 de Diciembre de 2026',
      authorRole: 'Maestro Tostador y Formador Q',
      keyTakeaways: [
        'Cambia una sola variable cada vez: fija el peso seco y ajusta la molienda para lograr 1:2 en 26–31 segundos.',
        'Purga 3–5 gramos tras cada ajuste en molinos con tolva antes de probar el nuevo espresso.',
        'Limpia las muelas semanalmente para evitar sabores rancios y amargor.',
      ],
      sections: [
        {
          heading: '1. Fija el Ratio antes de Mover las Muelas',
          paragraphs: [
            'Con una báscula de 0,1 g mide 18–20 g en seco y busca 36–40 g líquidos. Afina si corre demasiado rápido y abre si sobrepasa los 35 segundos.',
          ],
        },
        {
          heading: '2. Muelas Planas frente a Cónicas',
          paragraphs: [
            'Las muelas planas potencian claridad aromática en orígenes únicos; las cónicas destacan en cuerpo sedoso para bebidas con leche.',
          ],
          bullets: [
            'Aplica distribución con agujas WDT antes de prensar.',
            'Evita calentar el café por encima de 45°C en horas punta.',
          ],
        },
      ],
    },
    de: {
      category: 'Barista-Kalibrierung',
      title: 'Espressomühle präzise einstellen: Mahlscheiben, Brühverhältnis & Extraktion',
      excerpt:
        'Praxis-Routine für den Morgen-Check: Mahlscheiben-Geometrie, 1:2 Rezept-Referenz, Channeling vermeiden und Totraum managen.',
      publishedDate: '15. Dezember 2026',
      authorRole: 'Chef-Röster & Q-Trainer',
      keyTakeaways: [
        'Immer nur eine Variable ändern: Einwaage fixieren, Mahlgrad für 1:2 Ausbeute in 26–31 Sekunden justieren.',
        'Nach jeder Verstellung 3–5 g ausmahlen, damit der Testbezug stimmt.',
        'Mahlscheiben wöchentlich reinigen, um ranzige Kaffeeöle zu entfernen.',
      ],
      sections: [
        {
          heading: '1. Rezeptverhältnis vor dem Mahlgrad fixieren',
          paragraphs: [
            'Starten Sie mit 18–20 g Einwaage und zielen Sie auf 36–40 g in der Tasse.',
          ],
        },
        {
          heading: '2. Flache vs. konische Mahlwerke',
          paragraphs: [
            'Große flache Mahlscheiben liefern klare Fruchtnoten; konische Mahlwerke betonen cremige Textur im Milchgetränk.',
          ],
          bullets: [
            'WDT-Verteilung verhindert ungleichmäßige Extraktionskanäle.',
            'Bohnenbehälter über 40 % füllen für konstanten Mahlgrad.',
          ],
        },
      ],
    },
  },
  'cafe-startup-checklist': {
    ar: {
      category: 'إدارة وتشغيل المقاهي',
      title: 'قائمة التجهيز الشاملة لافتتاح مقهى مختص: المعدات، تدفق العمل وقائمة المشروبات',
      excerpt:
        'خطط لمشروع المقهى باحترافية: تصميم البار، التجهيزات الأساسية، الماتشا والكولد برو ومشروبات الباريستا غير الكحولية عالية الربحية.',
      publishedDate: '11 ديسمبر 2026',
      authorRole: 'مكتب استشارات مشاريع الضيافة',
      keyTakeaways: [
        'صمم مثلث حركة خالٍ من العوائق يربط المطحنة وصندوق التفريغ والآلة والثلاجة وغاسلة الأباريق.',
        'أضف شاي الماتشا الاحتفالي والكولد برو وموكتيلات الإسبريسو الخالية من الكحول لرفع مبيعات المساء.',
        'وحّد أغطية الأكواب بين مقاسي 8 و12 أونصة لتسريع التسليم.',
      ],
      sections: [
        {
          heading: '1. الهندسة العملية لمعدات البار',
          paragraphs: [
            'تعتمد سرعة الخدمة على ترتيب الأدوات أكثر من اتساع المساحة. ضع المطاحن بمحاذاة مجموعات الاستخلاص ومبرد الحليب ضمن خطوة واحدة دون التفاف كامل.',
          ],
          bullets: [
            'المحطة الرئيسية: آلة إسبريسو مجموعتين، مطحنة رئيسية + مطحنة ديكاف، أدوات كبس معيارية.',
            'الركن البارد والشاي: صانعة ثلج، أواني خفق الماتشا، موزعات كولد برو، رف نكهات نباتية.',
          ],
        },
        {
          heading: '2. هندسة قائمة المشروبات الخالية من الكحول',
          paragraphs: [
            'تحقق مشروبات الماتشا المثلجة والكولد برو وموكتيلات الباريستا الحمضية هوامش ربح تتجاوز 70% وتجذب شريحة أوسع من الزبائن طوال اليوم.',
          ],
        },
      ],
    },
    fr: {
      category: 'Gestion Café',
      title: 'Checklist Complète d’Ouverture de Coffee Shop : Matériel, Ergonomie & Carte',
      excerpt:
        'Planifiez votre lancement sans oubli : ergonomie du comptoir, équipements indispensables et carte rentable 100 % sans alcool.',
      publishedDate: '11 Décembre 2026',
      authorRole: 'Conseil Projets Hôtellerie Café',
      keyTakeaways: [
        'Organisez le triangle barista sans obstacle : moulin, tiroir à marc, groupe expresso, frigo lait et rince-pichet.',
        'Ajoutez matcha cérémonial, cold brew et mocktails botaniques sans alcool pour dynamiser l’après-midi.',
        'Standardisez vos couvercles à emporter sur 8 oz et 12 oz.',
      ],
      sections: [
        {
          heading: '1. Implantation du comptoir barista',
          paragraphs: [
            'La fluidité d’un bar dépend avant tout de la disposition des zones chaudes et froides sans croisements inutiles entre baristas.',
          ],
          bullets: [
            'Pôle Expresso : Machine 2 groupes PID, 2 moulins, rince-pichet intégré.',
            'Pôle Froid & Thé : Machine à glaçons, matcha cérémonial, sirops botaniques.',
          ],
        },
        {
          heading: '2. Diversifier les marges avec le matcha et les créations sans alcool',
          paragraphs: [
            'Les recettes sans alcool à forte valeur perçue (matcha glacé avoine, espresso tonic aux agrumes) génèrent plus de 70 % de marge brute sans cuisine lourde.',
          ],
        },
      ],
    },
    es: {
      category: 'Operación de Cafeterías',
      title: 'Checklist Completo para Abrir una Cafetería de Especialidad: Equipos y Carta',
      excerpt:
        'Organiza ergonomía de barra, preinstalaciones, maquinaria clave y carta de bebidas 100 % sin alcohol de alta rentabilidad.',
      publishedDate: '11 de Diciembre de 2026',
      authorRole: 'Asesoría de Proyectos HoReCa',
      keyTakeaways: [
        'Traza un triángulo operativo fluido entre molino, cajón de posos, grupos, refrigerador y lava-jarras.',
        'Suma matcha ceremonial, cold brew y mocktails de café sin alcohol para potenciar las tardes.',
        'Unifica tapas desechables en dos formatos estándar para agilizar entregas.',
      ],
      sections: [
        {
          heading: '1. Ergonomía y Equipamiento Esencial de Barra',
          paragraphs: [
            'Un diseño compacto bien resuelto duplica la velocidad de servicio respecto a una barra grande desordenada.',
          ],
          bullets: [
            'Zona Espresso: Máquina 2 grupos PID, molinos dedicados y prensa calibrada.',
            'Zona Fría y Té: Hielo cristalino, batidores de bambú matcha y siropes naturales.',
          ],
        },
        {
          heading: '2. Rentabilidad con Té Especializado y Mocktails Sin Alcohol',
          paragraphs: [
            'Las bebidas frías de autor y el matcha ceremonial superan el 70 % de margen bruto y fidelizan a clientes de tarde.',
          ],
        },
      ],
    },
    de: {
      category: 'Café-Gründung',
      title: 'Komplette Café-Eröffnungs-Checkliste: Technik, Bar-Workflow & Getränkekarte',
      excerpt:
        'Von Bar-Ergonomie und Wasseranschlüssen bis zu Cold Brew, Matcha-Service und margenstarken alkoholfreien Signature-Drinks.',
      publishedDate: '11. Dezember 2026',
      authorRole: 'Gastronomie-Projektberatung',
      keyTakeaways: [
        'Barista-Dreieck ohne Umwege planen: Mühle, Abschlagbox, Brühgruppe, Milchkühlschrank und Pitcher-Spüler.',
        'Alkoholfreie Espresso-Tonics, Matcha-Lattes und Cold Brew steigern Nachmittagsumsätze deutlich.',
        'Einheitliche Deckelgrößen für 8oz und 12oz sparen Lagerplatz.',
      ],
      sections: [
        {
          heading: '1. Praxisnahe Bar-Architektur',
          paragraphs: [
            'Kurze Laufwege und separate Pour-Over- oder Kaltgetränke-Stationen verhindern Staus zu Stoßzeiten.',
          ],
          bullets: [
            'Espresso-Kern: 2-Gruppen PID-Maschine, Hauptmühle, Zweitmühle.',
            'Kalt- & Teebar: Eisbereiter, Zeremonien-Matcha, botanische Sirupe.',
          ],
        },
        {
          heading: '2. Hohe Margen mit Tee & Alkoholfreien Signature-Drinks',
          paragraphs: [
            'Alkoholfreie Barista-Kreationen erzielen über 70 % Rohertrag bei minimalem Platzbedarf.',
          ],
        },
      ],
    },
  },
  'specialty-brewing-methods': {
    ar: {
      category: 'علم الاستخلاص',
      title: 'مقارنة طرق تحضير القهوة المختصة: التقطير V60، الغمر، الكولد برو والركوة',
      excerpt:
        'اضبط حرارة المياه ودرجة الطحن ونسب الاستخلاص عبر التقطير المخروطي، الغمر الكامل، النقع البارد لمدة 18 ساعة والقهوة العربية بالهيل.',
      publishedDate: '6 ديسمبر 2026',
      authorRole: 'أخصائية التذوق والاستخلاص',
      keyTakeaways: [
        'تألق قهوة الفلتر V60 عند نسبة 1:16 (15 جم قهوة إلى 240 مل ماء بحرارة 93°م) خلال دقيقتين و45 ثانية.',
        'أدوات الغمر الكامل مثل الفرنش برس تمنح قواماً مخملياً متسامحاً مع تباين الطحن.',
        'النقع البارد 16–18 ساعة يخفض الإحساس بالحموضة بأكثر من 50% ويبرز حلاوة الشوكولاتة.',
      ],
      sections: [
        {
          heading: '1. التقطير المخروطي (V60 و Origami)',
          paragraphs: [
            'يبرز التقطير الورقي النقاء الزهري والفاكهي لمحاصيل شرق أفريقيا والأنديز. اشطف الفلتر بالماء الساخن دائماً قبل إضافة البن المطحون، وابدأ بترطيب 45 مل لمدة 35 ثانية.',
          ],
        },
        {
          heading: '2. التقطير البارد مقابل القهوة المثلجة الفلاش اليابانية',
          paragraphs: [
            'يعطي الكولد برو المركز نعومة شوكولاتية ممتازة مع الحليب النباتي أو التونيك، بينما يحفظ التقطير الساخن المباشر فوق الثلج النكهات الزهرية المشرقة.',
          ],
          bullets: [
            'V60 فلتر: طحن متوسط النعومة · نسبة 1:16 · 92–95°م · وقت 2:30–3:00.',
            'فرنش برس: طحن خشن · نسبة 1:15 · 94°م · نقع 4 دقائق.',
            'القهوة التركية/العربية: طحن فائق النعومة · نسبة 1:10 · بدء بماء بارد.',
          ],
        },
      ],
    },
    fr: {
      category: 'Science de l’Extraction',
      title: 'Comparatif des Méthodes Douces : V60, Immersion, Cold Brew & Ibrik',
      excerpt:
        'Température d’eau, finesse de mouture et ratios optimaux pour filtre conique, piston, macération à froid 18 heures et café oriental.',
      publishedDate: '6 Décembre 2026',
      authorRole: 'Spécialiste Sensorielle & Extraction',
      keyTakeaways: [
        'Le V60 brille au ratio 1:16 (15 g pour 240 g d’eau à 93°C) en 2 min 45.',
        'L’immersion complète offre une texture soyeuse tolérante aux variations de mouture.',
        'La macération à froid réduit l’acidité perçue de plus de 50 % tout en renforçant la douceur cacao.',
      ],
      sections: [
        {
          heading: '1. Filtration Conique V60',
          paragraphs: [
            'Rincez toujours le filtre papier avant d’infuser pour chauffer la carafe et libérer la pureté florale des terroirs d’altitude.',
          ],
        },
        {
          heading: '2. Cold Brew 18h vs Café Glacé Flash Japonais',
          paragraphs: [
            'Le cold brew concentré s’associe parfaitement aux tonics et laits végétaux ; le flash brew capture immédiatement les arômes fruités sur glaçons.',
          ],
          bullets: [
            'V60 : Mouture moyenne-fine · Ratio 1:16 · 92–95°C · 2:30–3:00.',
            'Piston : Mouture grossière · Ratio 1:15 · 94°C · 4 min.',
            'Ibrik : Mouture extra-fine · Ratio 1:10 · Eau froide au départ.',
          ],
        },
      ],
    },
    es: {
      category: 'Ciencia de Extracción',
      title: 'Métodos de Preparación de Especialidad: V60, Inmersión, Cold Brew e Ibrik',
      excerpt:
        'Compara temperaturas, moliendas y proporciones entre filtro cónico, prensa francesa, extracción lenta en frío y café tradicional.',
      publishedDate: '6 de Diciembre de 2026',
      authorRole: 'Especialista Sensorial',
      keyTakeaways: [
        'El V60 destaca con ratio 1:16 (15 g café por 240 ml a 93°C) terminando cerca de 2:45.',
        'La inmersión entrega textura sedosa incluso con molienda manual.',
        'El cold brew de 16–18 horas reduce la acidez percibida en más del 50 %.',
      ],
      sections: [
        {
          heading: '1. Vertido Cónico (V60 y Origami)',
          paragraphs: [
            'Enjuaga siempre el filtro de papel primero, realiza una preinfusión de 35 segundos y vierte suavemente en círculos concéntricos.',
          ],
        },
        {
          heading: '2. Cold Brew Lento frente a Café Helado Flash',
          paragraphs: [
            'Mientras el cold brew concentra notas dulces a cacao, el método japonés sobre hielo preserva jazmín y frutas de hueso.',
          ],
          bullets: [
            'V60: Molienda media-fina · 1:16 · 92–95°C · 2:30–3:00 min.',
            'Prensa Francesa: Molienda gruesa · 1:15 · 94°C · 4:00 min.',
            'Ibrik: Molienda extrafina · 1:10 · Inicio en agua fría.',
          ],
        },
      ],
    },
    de: {
      category: 'Brühwissenschaft',
      title: 'Brühmethoden im Vergleich: V60 Handfilter, Immersion, Cold Brew & Ibrik',
      excerpt:
        'Wassertemperatur, Mahlgrad und Brühverhältnisse für Handfilter, French Press, 18-Stunden-Cold-Brew und Mokka mit Kardamom.',
      publishedDate: '6. Dezember 2026',
      authorRole: 'Sensorik- & Extraktionsexpertin',
      keyTakeaways: [
        'Handfilter überzeugt bei 1:16 (15 g auf 240 ml bei 93°C) in ca. 2:45 Minuten.',
        'Immersion liefert vollmundigen Körper und verzeiht gröbere Mahlgradschwankungen.',
        '18h Cold Brew senkt wahrgenommene Säure um über 50 % bei süßer Schokoladennote.',
      ],
      sections: [
        {
          heading: '1. Konischer Handfilter (V60)',
          paragraphs: [
            'Papierfilter vorab heiß ausspülen, 35 Sekunden vorquellen lassen und in zwei gleichmäßigen Kreiszügen aufgießen.',
          ],
        },
        {
          heading: '2. Cold Brew vs. Japanischer Flash Brew',
          paragraphs: [
            'Kalt mazeriertes Konzentrat harmoniert mit Haferdrink und Tonic, während heiß über Eis gebrühter Kaffee florale Noten bewahrt.',
          ],
          bullets: [
            'V60: Mittel-fein · 1:16 · 92–95°C · 2:30–3:00 Min.',
            'French Press: Grob · 1:15 · 94°C · 4:00 Min.',
            'Ibrik / Mokka: Staubfein · 1:10 · Mit kaltem Wasser starten.',
          ],
        },
      ],
    },
  },
  'non-alcoholic-signature-drink-recipes': {
    ar: {
      category: 'مشروبات مبتكرة بدون كحول',
      title: 'خمس وصفات مشروبات مقاهي فاخرة خالية من الكحول 100%: ماتشا، إسبريسو تونيك وموكتيلات',
      excerpt:
        'وصفات مجربة على البار تجمع الكولد برو أحادي المنشأ وماتشا كيوتو الاحتفالية وخلاصات الحمضيات النباتية ورغوة النباتات المخملية.',
      publishedDate: '1 ديسمبر 2026',
      authorRole: 'فريق تطوير المشروبات غير الكحولية',
      keyTakeaways: [
        'اسكب الإسبريسو ببطء فوق ملعقة بار على التونيك المثلج للحفاظ على الفوران والطبقات اللونية.',
        'اخفق الماتشا بماء بدرجة 72°م فقط قبل سكبها فوق حليب الشوفان المثلج لتجنب المرارة.',
        'جميع الوصفات الخمس خالية من الكحول بنسبة 0.0% وتعتمد على مستخلصات نباتية طبيعية.',
      ],
      sections: [
        {
          heading: '1. إسبريسو تونيك بإكليل الجبل والحمضيات النباتية (0.0% كحول)',
          paragraphs: [
            'املأ كوباً طويلاً بالثلج النقي وأضف 15 مل من شراب الحمضيات النباتي مع 130 مل من مياه التونيك الجافة، ثم طفّ جرعة إسبريسو إثيوبية مزدوجة فوق ظهر ملعقة التقديم وزيّن بغصن إكليل جبل طازج.',
          ],
        },
        {
          heading: '2. ماتشا كيوتو أوجي المثلجة بحليب الشوفان ورغوة الفانيلا المملحة',
          paragraphs: [
            'انخل 2.5 جم ماتشا أوجي احتفالية واخفقها مع 50 مل ماء بدرجة 72°م بخفاقة الخيزران، ثم اسكبها فوق 150 مل حليب شوفان مثلج مع 10 مل فانيلا مدغشقر.',
          ],
          bullets: [
            'فيز الكراميل المملح بالكاسكارا: 60 مل مركز كولد برو + شراب كراميل مملح + شاي قشر البن الفوار.',
            'سبريتز كولد برو بالهيل والكركديه: كولد برو بارد + عسل بالزنجبيل + مياه معدنية فوارة.',
            'موكتيل الموكا الداكنة بالكاكاو: ريستريتو مخفوق + شراب جاناش الكاكاو + ثلج مجروش.',
          ],
        },
      ],
    },
    fr: {
      category: 'Mixologie Sans Alcool',
      title: 'Cinq Recettes Signature 100 % Sans Alcool : Matcha, Espresso Tonic & Mocktails',
      excerpt:
        'Formulations de bar testées associant cold brew d’origine, matcha d’Uji Kyoto, agrumes botaniques et mousses végétales soyeuses.',
      publishedDate: '1 Décembre 2026',
      authorRole: 'Studio R&D Boissons Sans Alcool',
      keyTakeaways: [
        'Versez doucement l’expresso sur le dos d’une cuillère de bar pour préserver les bulles du tonic.',
        'Fouettez le matcha à 72°C (jamais bouillant) avant de le verser sur lait d’avoine glacé.',
        'Toutes les recettes affichent 0,0 % d’alcool et utilisent exclusivement des extraits botaniques purs.',
      ],
      sections: [
        {
          heading: '1. Espresso Tonic Botanique Romarin & Agrumes (0,0 %)',
          paragraphs: [
            'Sur glaçons limpides, versez 15 ml de sirop d’orange sanguine botanique et 130 ml d’eau tonique, puis déposez délicatement un double expresso éthiopien et parfumez d’un brin de romarin.',
          ],
        },
        {
          heading: '2. Matcha Cérémonial Glacé Avoine & Nuage Vanille Salée',
          paragraphs: [
            'Fouettez 2,5 g de matcha Uji avec 50 ml d’eau à 72°C au chasen en bambou puis versez sur 150 ml de lait d’avoine barista glacé parfumé à la vanille de Madagascar.',
          ],
          bullets: [
            'Fizz Caramel Salé Cascara : Cold brew concentré + caramel salé + infusion cascara pétillante.',
            'Spritz Cold Brew Cardamome Hibiscus : Infusion froide à la cardamome + eau pétillante.',
            'Mocktail Moka Cacao Intense : Double ristretto frappé + sirop ganache noir + muscade fraîche.',
          ],
        },
      ],
    },
    es: {
      category: 'Coctelería Sin Alcohol',
      title: 'Cinco Recetas de Cafetería 100 % Sin Alcohol: Matcha, Espresso Tonic y Mocktails',
      excerpt:
        'Fórmulas de barra probadas con cold brew de origen, matcha ceremonial de Kioto, cítricos botánicos y espumas vegetales.',
      publishedDate: '1 de Diciembre de 2026',
      authorRole: 'Equipo I+D Bebidas Sin Alcohol',
      keyTakeaways: [
        'Vierte el espresso lentamente sobre cuchara de bar para conservar intacta la burbuja del agua tónica.',
        'Bate el matcha a 72°C (nunca hirviendo) antes de añadirlo sobre bebida de avena fría.',
        'Todas las recetas garantizan 0,0 % de alcohol y siropes botánicos naturales.',
      ],
      sections: [
        {
          heading: '1. Espresso Tonic Botánico con Romero y Cítricos (0,0 % ABV)',
          paragraphs: [
            'Combina 15 ml de sirope cítrico de naranja sanguina con 130 ml de tónica seca sobre hielo cristalino, corona con un doble espresso lavado y aromatiza con romero fresco.',
          ],
        },
        {
          heading: '2. Matcha Ceremonial Uji Helado con Avena y Espuma Salada',
          paragraphs: [
            'Tamiza 2,5 g de matcha de Kioto, bate con 50 ml de agua a 72°C usando batidor chasen y sirve suavemente sobre 150 ml de leche de avena fría con vainilla de Madagascar.',
          ],
          bullets: [
            'Caramel Cascara Fizz: Concentrado cold brew + caramelo salado + té de cáscara con gas.',
            'Cold Brew Spritz Cardamomo: Cold brew especiado + miel-jengibre + agua mineral con gas.',
            'Mocktail Cacao Espresso: Ristretto agitado + ganache de cacao oscuro + nuez moscada.',
          ],
        },
      ],
    },
    de: {
      category: 'Alkoholfreie Bar-Kunst',
      title: 'Fünf 100 % Alkoholfreie Café-Signature-Rezepte: Matcha, Espresso Tonic & Mocktails',
      excerpt:
        'Praxiserprobte Café-Rezepturen aus Single-Origin Cold Brew, Zeremonien-Matcha, Zitrus-Botanik und Hafer-Cold-Foam.',
      publishedDate: '1. Dezember 2026',
      authorRole: 'Alkoholfreies Getränke-Labor',
      keyTakeaways: [
        'Espresso langsam über einen Barlöffel auf Tonic geben, damit Kohlensäure und Schichtung perfekt bleiben.',
        'Matcha stets bei 72°C aufschlagen, niemals kochend, für süße Umami-Balance.',
        'Alle fünf Kreationen enthalten 0,0 % Alkohol.',
      ],
      sections: [
        {
          heading: '1. Rosmarin-Zitrus Botanischer Espresso Tonic (0,0 % ABV)',
          paragraphs: [
            '15 ml Blutorangen-Zitrus-Sirup mit 130 ml trockenem Tonic auf Eis geben und sanft mit einem doppelten äthiopischen Espresso und frischem Rosmarin abrunden.',
          ],
        },
        {
          heading: '2. Uji Zeremonien-Matcha auf Hafermilch & Vanille-Schaum',
          paragraphs: [
            '2,5 g Uji-Matcha mit 50 ml Wasser bei 72°C schaumig schlagen und auf eisgekühlte Barista-Hafermilch mit Madagaskar-Vanille gießen.',
          ],
          bullets: [
            'Salted Caramel Cascara Fizz: Cold Brew Konzentrat + Karamell + spritziger Cascara-Aufguss.',
            'Kardamom-Hibiskus Cold Brew Spritz: Kaltgebrühter Gewürzkaffee + Mineralwasser.',
            'Schoko-Espresso Mocktail: Geschüttelter Ristretto + dunkler Kakao-Sirup + Muskat.',
          ],
        },
      ],
    },
  },
};

export function translateBlogArticle(
  article: CoffeeBlogArticle,
  locale: Locale
): CoffeeBlogArticle {
  if (locale === 'en') return article;
  const localized = BLOG_TRANSLATIONS[article.slug]?.[locale as Lang4];
  if (!localized) return article;
  return {
    ...article,
    category: localized.category,
    title: localized.title,
    excerpt: localized.excerpt,
    publishedDate: localized.publishedDate,
    authorRole: localized.authorRole,
    keyTakeaways: localized.keyTakeaways,
    sections: localized.sections,
  };
}

export function getBlogArticleBySlug(slug: string | null | undefined): CoffeeBlogArticle {
  if (!slug) return COFFEE_BLOG_ARTICLES[0];
  return COFFEE_BLOG_ARTICLES.find((a) => a.slug === slug) ?? COFFEE_BLOG_ARTICLES[0];
}
