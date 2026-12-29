import { CoreLocale, Locale } from '../types/marketplace';

export type LegalPageKey = 'about' | 'privacy-policy' | 'terms' | 'disclaimer';

export interface LegalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
}

export interface LegalDocumentContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  lastUpdatedLabel: string;
  sections: LegalSection[];
}

export const LEGAL_DOCUMENTS: Record<
  LegalPageKey,
  Record<CoreLocale, LegalDocumentContent> & Partial<Record<Locale, LegalDocumentContent>>
> = {
  about: {
    en: {
      eyebrow: 'About CENTER CAFFE',
      title: 'About Us — THE WORLD OF COFFEE',
      subtitle:
        'Everything About Coffee in One Place: uniting specialty beans, commercial espresso engineering, barista craft, and a 100% non-alcoholic global beverage directory.',
      lastUpdatedLabel: 'Updated December 22, 2026',
      sections: [
        {
          heading: '1. Our Mission & Editorial Standards',
          paragraphs: [
            'CENTER CAFFE – THE WORLD OF COFFEE was founded to give roasters, café founders, baristas, green coffee buyers, and hospitality equipment teams a single transparent hub for sourcing and technical guidance.',
            'Alongside our commercial catalog of espresso machines, burr grinders, single-origin beans, ceremonial matcha, tea, syrups, and café spare parts, our editorial desk publishes original equipment buying guides, extraction calibration resources, and non-alcoholic beverage R&D.',
          ],
        },
        {
          heading: '2. 100% Non-Alcoholic Marketplace & Global Directory',
          paragraphs: [
            'CENTER CAFFE operates strictly as a 100% non-alcoholic specialty coffee, tea, mineral water, botanical syrup, and hospitality supplies platform.',
            'Our Global Beverage Directory profiles international coffee roasters, espresso equipment engineers, mineral water houses, tea specialists, and barista plant-milk innovators with verified official web references and zero misleading claims of undisclosed official distributorships.',
          ],
          bullets: [
            '39 curated specialty coffee, espresso machine, grinder, matcha, syrup, and HoReCa supply SKUs.',
            'Direct multi-currency pricing in USD, EUR, GBP, and MAD plus B2B Request for Quotation (RFQ) workflows.',
            'Direct verified trade assistance via email (mohamedelgoumi60@gmail.com) and WhatsApp (+212 714 640 107).',
          ],
        },
      ],
    },
    ar: {
      eyebrow: 'حول منصة CENTER CAFFE',
      title: 'من نحن — عالم القهوة (THE WORLD OF COFFEE)',
      subtitle:
        'كل ما يتعلق بالقهوة في مكان واحد: نجمع حبوب القهوة المختصة، آلات الإسبريسو التجارية، معدات الباريستا، ودليل المشروبات العالمي الخالي من الكحول بنسبة 100%.',
      lastUpdatedLabel: 'آخر تحديث: 22 ديسمبر 2026',
      sections: [
        {
          heading: '1. رسالتنا والمعايير التحريرية',
          paragraphs: [
            'تأسست منصة CENTER CAFFE – عالم القهوة لتمنح أصحاب المقاهي والمحامص والباريستا ومشتري الضيافة مرجعاً موثوقاً وشاملاً للتوريد والمعرفة التقنية.',
            'إلى جانب متجرنا للآلات والمطاحن والبن المختص والماتشا والشاي والنكهات وقطع الغيار، ينشر فريقنا أدلة أصلية لشراء المعدات ومعايرة الطحن وابتكار مشروبات المقاهي الخالية من الكحول.',
          ],
        },
        {
          heading: '2. منصة خالية من الكحول 100% ودليل مصنّعين عالمي',
          paragraphs: [
            'تلتزم CENTER CAFFE بتقديم منتجات القهوة المختصة والشاي والمياه المعدنية والشراب النباتي ومعدات الضيافة الخالية تماماً من أي منتجات كحولية.',
            'يعرض دليل المشروبات العالمي أبرز الشركات العالمية بمعلومات موثقة وروابط مواقعها الرسمية بشفافية كاملة.',
          ],
          bullets: [
            'تسعير متعدد العملات (USD و EUR و GBP و MAD) وطلبات عروض الأسعار B2B RFQ.',
            'دعم تجاري مباشر عبر البريد mohamedelgoumi60@gmail.com وواتساب ‎+212 714 640 107.',
          ],
        },
      ],
    },
    fr: {
      eyebrow: 'À Propos de CENTER CAFFE',
      title: 'À Propos — THE WORLD OF COFFEE',
      subtitle:
        'Tout l’univers du café réuni en un seul lieu : grains de spécialité, machines expresso pros, outillage barista et annuaire mondial 100 % sans alcool.',
      lastUpdatedLabel: 'Mise à jour : 22 Décembre 2026',
      sections: [
        {
          heading: '1. Notre Mission & Rigueur Éditoriale',
          paragraphs: [
            'CENTER CAFFE accompagne les torréfacteurs, gérants de coffee shops, baristas et acheteurs HoReCa grâce à un catalogue multi-devises et des guides techniques pratiques rédigés en interne.',
          ],
        },
        {
          heading: '2. Plateforme 100 % Sans Alcool & Annuaire Transparent',
          paragraphs: [
            'Notre place de marché et notre annuaire international couvrent exclusivement le café, les équipements, le matcha, le thé, les eaux minérales et les sirops botaniques sans alcool.',
          ],
          bullets: [
            'Devis B2B RFQ, panier multi-devises (USD, EUR, GBP, MAD) et assistance directe WhatsApp (+212 714 640 107).',
          ],
        },
      ],
    },
    es: {
      eyebrow: 'Sobre CENTER CAFFE',
      title: 'Quiénes Somos — THE WORLD OF COFFEE',
      subtitle:
        'Todo sobre el café en un solo lugar: granos de especialidad, maquinaria espresso comercial, barismo y directorio internacional 100 % sin alcohol.',
      lastUpdatedLabel: 'Actualizado: 22 de Diciembre de 2026',
      sections: [
        {
          heading: '1. Misión y Estándar Editorial',
          paragraphs: [
            'CENTER CAFFE ofrece a tostadores, baristas y proyectos HoReCa una plataforma integral con catálogo técnico, precios transparentes y guías educativas originales.',
          ],
        },
        {
          heading: '2. Ecosistema 100 % Sin Alcohol',
          paragraphs: [
            'Operamos exclusivamente en café de especialidad, maquinaria profesional, té, matcha, aguas minerales y coctelería barista sin alcohol.',
          ],
        },
      ],
    },
    de: {
      eyebrow: 'Über CENTER CAFFE',
      title: 'Über uns — THE WORLD OF COFFEE',
      subtitle:
        'Alles über Kaffee an einem Ort: Spezialitätenkaffee, Gewerbe-Espressotechnik, Barista-Bedarf und ein 100 % alkoholfreies internationales Herstellerverzeichnis.',
      lastUpdatedLabel: 'Stand: 22. Dezember 2026',
      sections: [
        {
          heading: '1. Unsere Mission & Redaktionelle Qualität',
          paragraphs: [
            'CENTER CAFFE unterstützt Röstereien, Café-Betreiber und Einkäufer mit praxisnahen Ratgebern, transparenten B2B-Großhandelskonditionen und geprüften Produktdaten.',
          ],
        },
        {
          heading: '2. 100 % Alkoholfreier Fachmarktplatz',
          paragraphs: [
            'Unser Sortiment und Herstellerverzeichnis umfassen ausschließlich Kaffee, Espressotechnik, Matcha, Tee, Mineralwasser und alkoholfreie Barista-Sirupe.',
          ],
        },
      ],
    },
  },

  'privacy-policy': {
    en: {
      eyebrow: 'Legal & Google AdSense Compliance',
      title: 'Privacy Policy',
      subtitle:
        'How CENTER CAFFE collects, uses, and safeguards visitor information, including disclosures regarding Google AdSense, third-party cookies, DoubleClick DART cookies, and advertising opt-out controls.',
      lastUpdatedLabel: 'Last Updated: December 22, 2026',
      sections: [
        {
          heading: '1. Information We Collect',
          paragraphs: [
            'CENTER CAFFE collects only the data necessary to operate marketplace orders, B2B Request for Quotation (RFQ) inquiries, contact form submissions, and saved browser preferences such as selected language, currency (USD/EUR/GBP/MAD), cart contents, and cookie consent status.',
            'When you submit an inquiry on our Contact Us page or place a trade request, we receive your name, email address, phone/WhatsApp number (if provided), company name, and message solely to respond to your request.',
          ],
        },
        {
          heading: '2. Google AdSense & Third-Party Advertising Cookies (DART Cookie Disclosure)',
          paragraphs: [
            'CENTER CAFFE may display third-party advertisements served through Google AdSense to support free educational Coffee Guides and marketplace access. Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to CENTER CAFFE or other websites on the Internet.',
            'Specifically, Google’s use of advertising cookies (historically and technically known as the DoubleClick DART cookie and modern Google advertising identifiers) enables Google and its partners to serve relevant advertisements to our visitors based on their visit to CENTER CAFFE and/or other sites across the web.',
            'We do not sell personal contact records or account credentials to advertisers. You may accept advertising personalization or restrict site cookies to essential technical functionality at any time using our Cookie Consent Banner or Footer Cookie Settings link.',
          ],
          links: [
            {
              label: 'Opt out of personalized advertising via Google Ads Settings',
              href: 'https://adssettings.google.com/',
            },
            {
              label: 'Opt out of third-party vendor cookies via Network Advertising Initiative (NAI)',
              href: 'https://optout.networkadvertising.org/',
            },
            {
              label: 'Manage Digital Advertising Choices (AboutAds / DAA)',
              href: 'https://www.aboutads.info/choices/',
            },
          ],
        },
        {
          heading: '3. Log Files, Analytics & Essential Functional Storage',
          paragraphs: [
            'Like standard web platforms, server logs may record non-identifying diagnostic telemetry such as browser type, referring page, viewport format, and timestamps for security and uptime protection. Local storage keys (`hc_cart_v1`, `hc_locale_v1`, `hc_currency_v1`, `hc_cookie_consent_v1`) retain your chosen shopping cart, language, currency, and privacy consent state.',
          ],
        },
        {
          heading: '4. GDPR, CCPA & Visitor Privacy Rights',
          paragraphs: [
            'Depending on your jurisdiction (including residents of the EEA, UK, Morocco, and California), you have the right to request access to personal data you submitted via forms, request correction or deletion of your inquiry data, object to personalized advertising, and withdraw cookie consent at any time.',
            'To exercise any privacy right or ask questions regarding this Privacy Policy, email our Data Compliance Desk at mohamedelgoumi60@gmail.com or message +212 714 640 107.',
          ],
        },
        {
          heading: '5. Children’s Information (COPPA)',
          paragraphs: [
            'CENTER CAFFE is a commercial coffee & café trade website and does not knowingly collect personally identifiable information from children under 13 years of age. If you believe a child provided personal information, please contact mohamedelgoumi60@gmail.com for prompt removal.',
          ],
        },
      ],
    },
    ar: {
      eyebrow: 'الامتثال القانوني وسياسات Google AdSense',
      title: 'سياسة الخصوصية (Privacy Policy)',
      subtitle:
        'توضح هذه السياسة كيفية تعامل منصة CENTER CAFFE مع البيانات وملفات تعريف الارتباط وإعلانات Google AdSense وملفات تعريف الارتباط DART وخيارات إلغاء التخصيص.',
      lastUpdatedLabel: 'آخر تحديث: 22 ديسمبر 2026',
      sections: [
        {
          heading: '1. البيانات التي نجمعها',
          paragraphs: [
            'نجمع فقط المعلومات الضرورية لتشغيل الطلبات وطلبات عروض الأسعار B2B ونموذج التواصل وحفظ تفضيلات اللغة والعملة وسلة التسوق وحالة موافقة ملفات تعريف الارتباط في متصفحك.',
          ],
        },
        {
          heading: '2. إعلانات Google AdSense وملفات تعريف الارتباط للطرف الثالث (DART Cookie)',
          paragraphs: [
            'قد تعرض منصة CENTER CAFFE إعلانات عبر خدمة Google AdSense. يستخدم الموردون الخارجيون، بمن فيهم شركة Google، ملفات تعريف الارتباط (Cookies) لعرض الإعلانات بناءً على زيارات المستخدم السابقة لموقعنا أو لمواقع أخرى على الإنترنت.',
            'يمكّن استخدام Google لملفات تعريف ارتباط الإعلانات (المعروفة بملف تعريف ارتباط DoubleClick DART وملفات الإعلانات الحديثة) شركة Google وشركاءها من عرض إعلانات مخصصة للزوار، ويمكنك في أي وقت اختيار الاكتفاء بملفات تعريف الارتباط الأساسية عبر شريط الموافقة.',
          ],
          links: [
            {
              label: 'إلغاء تخصيص الإعلانات عبر إعدادات إعلانات Google',
              href: 'https://adssettings.google.com/',
            },
            {
              label: 'إلغاء اشتراك ملفات الطرف الثالث عبر Network Advertising Initiative',
              href: 'https://optout.networkadvertising.org/',
            },
          ],
        },
        {
          heading: '3. حقوق الزوار وفق GDPR و CCPA والتواصل للخصوصية',
          paragraphs: [
            'يحق لك طلب الاطلاع على بيانات التواصل المرسلة من قبلك أو تصحيحها أو حذفها أو سحب موافقة ملفات تعريف الارتباط الإعلانية عبر مراسلتنا على البريد الإلكتروني mohamedelgoumi60@gmail.com.',
          ],
        },
      ],
    },
    fr: {
      eyebrow: 'Conformité Légale & Google AdSense',
      title: 'Politique de Confidentialité',
      subtitle:
        'Transparence sur la collecte de données, les cookies techniques, Google AdSense, le cookie publicitaire DoubleClick DART et les liens de désactivation.',
      lastUpdatedLabel: 'Mise à jour : 22 Décembre 2026',
      sections: [
        {
          heading: '1. Données Collectées',
          paragraphs: [
            'Nous collectons uniquement les données saisies volontairement dans le formulaire de contact, les demandes RFQ, le panier et les préférences locales de langue et de devise.',
          ],
        },
        {
          heading: '2. Google AdSense, Cookies Tiers & Cookie DART',
          paragraphs: [
            'Des fournisseurs tiers, dont Google via Google AdSense, utilisent des cookies pour diffuser des annonces en fonction des visites précédentes des utilisateurs sur CENTER CAFFE ou sur d’autres sites Web.',
            'Grâce au cookie publicitaire Google (DART / DoubleClick), Google et ses partenaires adaptent les annonces selon la navigation. Vous pouvez désactiver la personnalisation des annonces via les liens officiels ci-dessous ou via notre bannière de consentement.',
          ],
          links: [
            {
              label: 'Paramètres des annonces Google (désactivation)',
              href: 'https://adssettings.google.com/',
            },
            {
              label: 'Network Advertising Initiative Opt-Out',
              href: 'https://optout.networkadvertising.org/',
            },
          ],
        },
        {
          heading: '3. Droits RGPD & Contact DPO',
          paragraphs: [
            'Conformément au RGPD et aux lois applicables, contactez mohamedelgoumi60@gmail.com pour exercer vos droits d’accès, de rectification ou d’effacement.',
          ],
        },
      ],
    },
    es: {
      eyebrow: 'Cumplimiento Legal y Google AdSense',
      title: 'Política de Privacidad',
      subtitle:
        'Información detallada sobre tratamiento de datos, cookies técnicas, Google AdSense, cookies DART de terceros y controles de exclusión voluntaria.',
      lastUpdatedLabel: 'Actualizado: 22 de Diciembre de 2026',
      sections: [
        {
          heading: '1. Datos que Recopilamos',
          paragraphs: [
            'Solo tratamos los datos necesarios para gestionar consultas de contacto, solicitudes B2B, pedidos, idioma, divisa y consentimiento de cookies.',
          ],
        },
        {
          heading: '2. Google AdSense, Cookies de Terceros y Cookie DART',
          paragraphs: [
            'Proveedores externos, incluido Google mediante Google AdSense, utilizan cookies para mostrar anuncios según las visitas previas del usuario a CENTER CAFFE u otros sitios web.',
            'El uso de la cookie de publicidad de Google (DoubleClick DART) permite mostrar anuncios relevantes; puedes desactivar la publicidad personalizada en cualquier momento.',
          ],
          links: [
            {
              label: 'Configuración de Anuncios de Google',
              href: 'https://adssettings.google.com/',
            },
            {
              label: 'Exclusión de Network Advertising Initiative',
              href: 'https://optout.networkadvertising.org/',
            },
          ],
        },
        {
          heading: '3. Derechos de Privacidad y Contacto',
          paragraphs: [
            'Para ejercer derechos de acceso, rectificación o supresión, escribe a mohamedelgoumi60@gmail.com.',
          ],
        },
      ],
    },
    de: {
      eyebrow: 'Datenschutz & Google AdSense Richtlinien',
      title: 'Datenschutzerklärung',
      subtitle:
        'Transparente Hinweise zu gespeicherten Einstellungen, Kontaktanfragen, Google AdSense, Drittanbieter-Cookies, dem DoubleClick-DART-Cookie und Opt-out-Optionen.',
      lastUpdatedLabel: 'Stand: 22. Dezember 2026',
      sections: [
        {
          heading: '1. Erhobene Daten',
          paragraphs: [
            'Wir verarbeiten ausschließlich Angaben, die Sie im Kontaktformular, bei B2B-Anfragen, im Warenkorb oder zur Speicherung von Sprache, Währung und Cookie-Präferenzen übermitteln.',
          ],
        },
        {
          heading: '2. Google AdSense, Drittanbieter-Cookies & DART-Cookie',
          paragraphs: [
            'Drittanbieter einschließlich Google (über Google AdSense) verwenden Cookies, um Anzeigen auf Grundlage vorheriger Besuche eines Nutzers auf CENTER CAFFE oder anderen Websites auszuliefern.',
            'Mit dem Google-Werbecookie (DoubleClick DART-Cookie) können Google und Partner personalisierte Anzeigen schalten. Sie können personalisierte Werbung jederzeit deaktivieren.',
          ],
          links: [
            {
              label: 'Personalisierte Werbung in den Google-Anzeigeneinstellungen deaktivieren',
              href: 'https://adssettings.google.com/',
            },
            {
              label: 'Opt-out über Network Advertising Initiative (NAI)',
              href: 'https://optout.networkadvertising.org/',
            },
          ],
        },
        {
          heading: '3. Betroffenenrechte (DSGVO) & Kontakt',
          paragraphs: [
            'Anfragen zu Auskunft, Berichtigung oder Löschung richten Sie bitte an mohamedelgoumi60@gmail.com.',
          ],
        },
      ],
    },
  },

  terms: {
    en: {
      eyebrow: 'Platform Governance',
      title: 'Terms of Service',
      subtitle:
        'Terms governing marketplace browsing, commercial B2B RFQ submissions, editorial coffee guides, and use of the Global Beverage Directory on CENTER CAFFE.',
      lastUpdatedLabel: 'Effective: December 22, 2026',
      sections: [
        {
          heading: '1. Acceptance of Terms',
          paragraphs: [
            'By accessing CENTER CAFFE, browsing our non-alcoholic specialty catalog, reading Coffee Guides, or submitting B2B inquiries, you agree to comply with these Terms of Service and applicable international commerce laws.',
          ],
        },
        {
          heading: '2. Catalog Listings, Pricing & Multi-Currency Conversion',
          paragraphs: [
            'Retail and wholesale prices are anchored in USD and dynamically converted into EUR, GBP, and MAD for buyer convenience. Final commercial invoices, freight, customs duties, and local taxes are confirmed prior to shipment via order confirmation or official WhatsApp/email trade correspondence.',
          ],
        },
        {
          heading: '3. Non-Alcoholic Policy & Permissible Use',
          paragraphs: [
            'Sellers, distributors, and directory contributors may only list 100% non-alcoholic coffee, tea, matcha, water, syrup, equipment, and café products. Any unauthorized scraping, automated abuse, or submission of fraudulent seller credentials is strictly prohibited.',
          ],
        },
        {
          heading: '4. Intellectual Property & Changes to Service',
          paragraphs: [
            'Original articles, layouts, brand marks, and compilation structures belong to CENTER CAFFE. Listed third-party manufacturer names and logos remain the trademarks of their respective corporate owners.',
          ],
        },
      ],
    },
    ar: {
      eyebrow: 'حوكمة المنصة',
      title: 'شروط الخدمة (Terms of Service)',
      subtitle:
        'الأحكام المنظمة لاستخدام متجر CENTER CAFFE، وطلبات الجملة B2B RFQ، ودليل المصنّعين العالمي، وقسم أدلة القهوة.',
      lastUpdatedLabel: 'تاريخ السريان: 22 ديسمبر 2026',
      sections: [
        {
          heading: '1. قبول الشروط',
          paragraphs: [
            'باستخدامك موقع CENTER CAFFE أو إرسال طلب شراء أو عرض سعر B2B فإنك توافق على الالتزام بهذه الشروط والقوانين التجارية المعمول بها.',
          ],
        },
        {
          heading: '2. الأسعار والتحويل متعدد العملات',
          paragraphs: [
            'تعتمد الأسعار المرجعية على الدولار الأمريكي وتُعرض بعملات USD و EUR و GBP و MAD لتسهيل التقدير، وتُعتمد الفاتورة النهائية وتفاصيل الشحن قبل التأكيد النهائي للطلب.',
          ],
        },
        {
          heading: '3. سياسة المنتجات الخالية من الكحول والملكية الفكرية',
          paragraphs: [
            'يُسمح حصراً بإدراج منتجات القهوة والشاي والمعدات والمشروبات غير الكحولية بنسبة 100%. تبقى العلامات التجارية للمصنّعين ملكاً لأصحابها وتُذكر للتعريف في الدليل فقط.',
          ],
        },
      ],
    },
    fr: {
      eyebrow: 'Règlement de la Plateforme',
      title: 'Conditions Générales d’Utilisation',
      subtitle:
        'Règles applicables à la consultation du catalogue, aux demandes de devis B2B RFQ et aux guides éditoriaux de CENTER CAFFE.',
      lastUpdatedLabel: 'En vigueur : 22 Décembre 2026',
      sections: [
        {
          heading: '1. Acceptation des Conditions',
          paragraphs: [
            'L’utilisation de CENTER CAFFE implique l’acceptation pleine et entière des présentes conditions de service.',
          ],
        },
        {
          heading: '2. Prix Multi-Devises & Devis B2B',
          paragraphs: [
            'Les conversions USD, EUR, GBP et MAD sont fournies à titre indicatif ; toute commande B2B fait l’objet d’une confirmation commerciale écrite.',
          ],
        },
        {
          heading: '3. Charte 100 % Sans Alcool & Propriété Intellectuelle',
          paragraphs: [
            'Seuls les produits sans alcool liés au café, au thé et aux boissons de café sont admis sur la plateforme.',
          ],
        },
      ],
    },
    es: {
      eyebrow: 'Normativa de la Plataforma',
      title: 'Términos de Servicio',
      subtitle:
        'Condiciones de uso del catálogo, solicitudes B2B RFQ, directorio de fabricantes y guías editoriales de CENTER CAFFE.',
      lastUpdatedLabel: 'Vigente: 22 de Diciembre de 2026',
      sections: [
        {
          heading: '1. Aceptación de los Términos',
          paragraphs: [
            'El acceso a CENTER CAFFE supone la aceptación de estas condiciones de uso.',
          ],
        },
        {
          heading: '2. Precios Multi-Divisa y Políticas Sin Alcohol',
          paragraphs: [
            'Todos los artículos publicados son 100 % sin alcohol y las conversiones a EUR, GBP y MAD son referenciales hasta confirmar factura comercial.',
          ],
        },
      ],
    },
    de: {
      eyebrow: 'Nutzungsbedingungen',
      title: 'Nutzungsbedingungen (Terms of Service)',
      subtitle:
        'Bedingungen für den Marktplatz, B2B-Anfragen, das Herstellerverzeichnis und redaktionelle Ratgeber auf CENTER CAFFE.',
      lastUpdatedLabel: 'Gültig ab: 22. Dezember 2026',
      sections: [
        {
          heading: '1. Geltungsbereich & Preise',
          paragraphs: [
            'Mit der Nutzung von CENTER CAFFE akzeptieren Sie diese Bedingungen. Währungsumrechnungen dienen der Orientierung bis zur schriftlichen Auftragsbestätigung.',
          ],
        },
        {
          heading: '2. Alkoholfreier Fachhandel & Markenrechte',
          paragraphs: [
            'Ausschließlich alkoholfreie Produkte und Kaffee-Fachausrüstung sind zugelassen. Genannte Marken dienen ausschließlich der Identifikation.',
          ],
        },
      ],
    },
  },

  disclaimer: {
    en: {
      eyebrow: 'Editorial & Directory Transparency',
      title: 'Disclaimer',
      subtitle:
        'Important notices regarding technical equipment guides, independent manufacturer directory listings, non-alcoholic compliance, and third-party external links.',
      lastUpdatedLabel: 'Updated: December 22, 2026',
      sections: [
        {
          heading: '1. Technical & Purchasing Advice Disclaimer',
          paragraphs: [
            'All espresso machine sizing guides, grinder dial-in tips, café startup checklists, brewing recipes, and beverage R&D formulations published on CENTER CAFFE are provided for general educational and informational purposes. Always verify local electrical codes, plumbing clearances, and manufacturer specifications with a licensed commercial technician before installing commercial machinery.',
          ],
        },
        {
          heading: '2. Independent Directory & Third-Party Trademarks',
          paragraphs: [
            'Company profiles, brand names, and official website references in the Global Beverage Directory and Coffee Brands Directory are provided for industry reference and international trade discovery. Listing a manufacturer or brand does not imply official sponsorship, endorsement, or exclusive agency unless explicitly stated.',
          ],
        },
        {
          heading: '3. Advertising & External Links Disclosure',
          paragraphs: [
            'CENTER CAFFE may host display advertising through Google AdSense and link to external official manufacturer portals. We are not responsible for the content, privacy practices, or availability of third-party external websites.',
          ],
        },
      ],
    },
    ar: {
      eyebrow: 'الشفافية التحريرية والدليل',
      title: 'إخلاء المسؤولية (Disclaimer)',
      subtitle:
        'إشعارات هامة حول الأدلة التقنية للمعدات، واستقلالية دليل المصنّعين، والروابط الخارجية.',
      lastUpdatedLabel: 'آخر تحديث: 22 ديسمبر 2026',
      sections: [
        {
          heading: '1. إخلاء المسؤولية التقنية والإرشادية',
          paragraphs: [
            'جميع الأدلة المنشورة حول شراء آلات الإسبريسو ومعايرة المطاحن وتجهيز المقاهي هي مواد إرشادية تعليمية. يُرجى مراجعة الفني المختص ومواصفات الشركة المصنّعة قبل التركيب التجاري.',
          ],
        },
        {
          heading: '2. استقلالية الدليل والعلامات التجارية',
          paragraphs: [
            'إدراج أسماء الشركات والمواقع الرسمية في دليل المشروبات العالمي يهدف إلى التعريف الصناعي والتجاري فقط ولا يعني بالضرورة شراكة حصرية أو وكالة رسمية ما لم يُنص على ذلك صراحةً.',
          ],
        },
        {
          heading: '3. الإعلانات والروابط الخارجية',
          paragraphs: [
            'قد يتضمن الموقع إعلانات من Google AdSense وروابط لمواقع مصنّعين رسمية، ولا تتحمل المنصة مسؤولية محتوى المواقع الخارجية.',
          ],
        },
      ],
    },
    fr: {
      eyebrow: 'Transparence Éditoriale & Annuaire',
      title: 'Avertissement (Disclaimer)',
      subtitle:
        'Précisions concernant nos guides techniques café, l’indépendance de notre annuaire et les liens externes.',
      lastUpdatedLabel: 'Mise à jour : 22 Décembre 2026',
      sections: [
        {
          heading: '1. Portée des Conseils Techniques',
          paragraphs: [
            'Nos guides d’achat machines et recettes baristas sont fournis à titre informatif ; faites toujours valider vos raccordements électriques et hydrauliques par un technicien qualifié.',
          ],
        },
        {
          heading: '2. Marques Tierces & Liens Externes',
          paragraphs: [
            'Les fiches fabricants citées dans l’annuaire le sont à titre strictement informatif et n’impliquent aucun partenariat officiel non déclaré. Nous déclinons toute responsabilité quant aux sites externes tiers.',
          ],
        },
      ],
    },
    es: {
      eyebrow: 'Transparencia Editorial',
      title: 'Descargo de Responsabilidad (Disclaimer)',
      subtitle:
        'Avisos sobre nuestras guías técnicas de café, independencia del directorio de fabricantes y enlaces externos.',
      lastUpdatedLabel: 'Actualizado: 22 de Diciembre de 2026',
      sections: [
        {
          heading: '1. Uso de Guías Técnicas y Marcas de Terceros',
          paragraphs: [
            'El contenido editorial sobre equipos y recetas es orientativo. Las marcas comerciales citadas pertenecen a sus respectivos propietarios y se mencionan con fines informativos.',
          ],
        },
      ],
    },
    de: {
      eyebrow: 'Redaktionelle Transparenz',
      title: 'Haftungsausschluss (Disclaimer)',
      subtitle:
        'Hinweise zu technischen Kaffee-Ratgebern, der Unabhängigkeit des Herstellerverzeichnisses und externen Links.',
      lastUpdatedLabel: 'Stand: 22. Dezember 2026',
      sections: [
        {
          heading: '1. Technische Hinweise & Markenunabhängigkeit',
          paragraphs: [
            'Unsere Geräte- und Brüh-Ratgeber dienen der Information; Installationen sind stets durch Fachpersonal zu prüfen. Genannte Marken bleiben Eigentum ihrer Inhaber.',
          ],
        },
      ],
    },
  },
};
