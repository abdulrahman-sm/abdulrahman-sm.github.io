// ============================================================================
// AL-MALEK TRADING & IMPORTING CO. — UNIFIED CMS DATA STORE (AR / EN)
// Shared by index.html (public website) and admin.html (hidden CMS dashboard)
// ============================================================================

const CMS_STORAGE_KEY = 'almalek_cms_v1';
const CMS_LANG_KEY = 'almalek_lang';
const CMS_INBOX_KEY = 'almalek_inbox_v1';
const CMS_AUTH_KEY = 'almalek_admin_auth_v1';
const CMS_SESSION_KEY = 'almalek_admin_session_v1';

const DEFAULT_ADMIN_AUTH = {
  username: 'admin',
  password: 'almalek2026'
};

const DEFAULT_CMS_DATA = {
  appearance: {
    primaryColor: '#da1e48',
    primaryDark: '#b31438',
    navyColor: '#092032',
    navyLight: '#11324d',
    logoUrl: 'assets/images/banners/logo.png',
    footerLogoUrl: 'assets/images/banners/about.png',
    faviconUrl: 'assets/images/banners/favicon.ico',
    defaultLang: 'ar'
  },
  visibility: {
    hero: true,
    stats: true,
    services: true,
    about: true,
    milestones: true,
    medical: true,
    pharma: true,
    ida: true,
    partners: true,
    news: true,
    contact: true
  },
  site: {
    companyName: {
      ar: 'شركة الملك للتجارة والاستيراد',
      en: 'Al-Malek Trading & Importing Co.'
    },
    shortName: {
      ar: 'شركة الملك',
      en: 'AL-MALEK CO.'
    },
    tagline: {
      ar: 'ريادة في الحلول الطبية والدوائية ومستحضرات التجميل في اليمن منذ 2008',
      en: 'Pioneering Medical, Pharmaceutical & Beauty Solutions in Yemen Since 2008'
    },
    email: 'info@almalekye.com',
    secondaryEmail: 'info@almalek.com',
    whatsapp: '+9671215783',
    sanaaPhone: '(967 1) 215-783',
    adenPhone: '(967 2) 381-766',
    sanaaAddress: {
      ar: 'صنعاء: شارع الزبيري، جوار شركة راحة للنقل والسفريات',
      en: "Sana'a: Zubayri Street, Next to Raha Transport and Travel Co."
    },
    adenAddress: {
      ar: 'عدن: شارع الكثيري',
      en: 'Aden: Al-Katheri Street'
    },
    workingHours: {
      ar: 'السبت - الخميس: 8:30 صباحاً - 4:30 عصراً',
      en: 'Sat - Thu: 8:30 AM - 4:30 PM'
    },
    copyright: {
      ar: 'جميع الحقوق محفوظة لشركة الملك للتجارة والاستيراد © 2026',
      en: 'All Rights Reserved for ALMALEK. CO © 2026'
    },
    developerCredit: {
      ar: 'تم التطوير بواسطة عبد الرحمن سمير',
      en: 'Developed by Abdulrahman Samir'
    },
    social: {
      facebook: 'https://facebook.com',
      twitter: 'https://twitter.com',
      instagram: 'https://instagram.com',
      youtube: 'https://youtube.com',
      telegram: 'https://t.me'
    }
  },
  heroSlides: [
    {
      id: 'slide-1',
      badge: {
        ar: 'ابتكارات طبية ومخبرية رائدة',
        en: 'Medical Laboratory Innovations'
      },
      title: {
        ar: 'نُطوّر منظومة المختبرات التشخيصية في اليمن',
        en: 'Empowering Diagnostic Excellence Across Yemen'
      },
      subtitle: {
        ar: 'أحدث أجهزة التحاليل المخبرية والمحاليل المعتمدة من كبرى الشركات العالمية بدقة وموثوقية عالية.',
        en: 'Cutting-edge automated hematology, immunoassay analyzers, and certified reagents from world-leading manufacturers.'
      },
      ctaText: {
        ar: 'استعرض الأجهزة الطبية',
        en: 'Explore Medical Devices'
      },
      ctaLink: '#medical',
      image: 'assets/images/generated/hero-medical.jpg'
    },
    {
      id: 'slide-2',
      badge: {
        ar: 'القطاع الدوائي وسلاسل الإمداد',
        en: 'Trusted Pharmaceutical Distribution'
      },
      title: {
        ar: 'شراكات دوائية عالمية لضمان جودة العلاج',
        en: 'Global Pharmaceutical Agencies & Healthcare Access'
      },
      subtitle: {
        ar: 'نلتزم بتوفير الأدوية الأساسية والمستلزمات الجراحية وفق أعلى معايير التخزين والنقل المبرد.',
        en: 'Ensuring uninterrupted access to essential medications, surgical care, and cold-chain pharmaceutical logistics.'
      },
      ctaText: {
        ar: 'تصفح الوكالات الدوائية',
        en: 'View Our Agencies'
      },
      ctaLink: '#pharmaceutical',
      image: 'assets/images/generated/hero-pharma.jpg'
    },
    {
      id: 'slide-3',
      badge: {
        ar: 'قطاع التجميل والعناية الطبية',
        en: 'Clinical Beauty & Dermocosmetics'
      },
      title: {
        ar: 'منتجات عناية وجمال بمعايير طبية موثوقة',
        en: 'Refined Dermocosmetics & Wellness Experiences'
      },
      subtitle: {
        ar: 'علامات تجارية عالمية في العناية بالبشرة والشعر تلبي تطلعات المستهلكين والعيادات التخصصية.',
        en: 'Curated international skincare, haircare, and personal wellness brands trusted by specialists and consumers.'
      },
      ctaText: {
        ar: 'تواصل معنا',
        en: 'Request Consultation'
      },
      ctaLink: '#contact',
      image: 'assets/images/generated/hero-beauty.jpg'
    }
  ],
  stats: [
    {
      id: 'stat-1',
      value: '2008',
      label: { ar: 'تأسيس الشركة في اليمن', en: 'Established in Yemen' },
      icon: 'bx-buildings'
    },
    {
      id: 'stat-2',
      value: '+18',
      label: { ar: 'عاماً من الخبرة والريادة', en: 'Years of Excellence' },
      icon: 'bx-award'
    },
    {
      id: 'stat-3',
      value: '+11',
      label: { ar: 'وكالة دوائية وتجميلية عالمية', en: 'Global Brand Agencies' },
      icon: 'bx-globe'
    },
    {
      id: 'stat-4',
      value: '+13',
      label: { ar: 'شريكاً دولياً ومنظمة أممية', en: 'UN & NGO Partners' },
      icon: 'bx-heart-circle'
    }
  ],
  services: [
    {
      id: 'srv-medical',
      tag: { ar: 'القطاع الأول', en: 'Core Sector 01' },
      title: { ar: 'قطاع المختبرات الطبية', en: 'Medical Labs Products' },
      description: {
        ar: 'تُعد شركة الملك رائدة في تجهيز المختبرات الطبية في اليمن بأحدث أجهزة أمراض الدم والمناعة والكيمياء الحيوية والمحاليل المخبرية الدقيقة من مصادر عالمية موثوقة.',
        en: 'Al-Malek Corporation leads Yemen’s medical laboratory sector, empowering healthcare providers with cutting-edge diagnostic analyzers, reagents, and technical support.'
      },
      image: 'assets/images/generated/hero-medical.jpg',
      icon: 'bx-test-tube',
      link: '#medical'
    },
    {
      id: 'srv-pharma',
      tag: { ar: 'القطاع الثاني', en: 'Core Sector 02' },
      title: { ar: 'القطاع الدوائي', en: 'Pharmaceuticals' },
      description: {
        ar: 'ركيزة أساسية في المشهد الدوائي اليمني، نعمل على استيراد وتوزيع الأدوية والمستلزمات الطبية والجراحية لتعزيز البنية التحتية الصحية وتلبية احتياجات المستشفيات.',
        en: 'A pillar of Yemen’s pharmaceutical landscape, dedicated to ensuring reliable access to essential medications, clinical supplies, and specialized surgical products.'
      },
      image: 'assets/images/generated/hero-pharma.jpg',
      icon: 'bx-capsule',
      link: '#pharmaceutical'
    },
    {
      id: 'srv-beauty',
      tag: { ar: 'القطاع الثالث', en: 'Core Sector 03' },
      title: { ar: 'مستحضرات التجميل والعناية', en: 'Beauty & Dermocosmetics' },
      description: {
        ar: 'نمتد بالتزامنا نحو الصحة والرفاهية عبر باقة متكاملة من مستحضرات التجميل والعناية الطبية بالبشرة والشعر من أشهر العلامات الأوروبية والعالمية.',
        en: 'Extending our commitment to health and wellness with a vibrant clinical beauty and dermocosmetics portfolio tailored to modern self-care needs.'
      },
      image: 'assets/images/generated/hero-beauty.jpg',
      icon: 'bx-spa',
      link: '#pharmaceutical'
    }
  ],
  about: {
    subtitle: { ar: 'من نحن', en: 'WHO WE ARE' },
    title: {
      ar: 'شركة الملك للتجارة والاستيراد — إحدى شركات مجموعة العالمية',
      en: 'Al-Malek Trading & Importing Co. — Universal Group Member'
    },
    description: {
      ar: 'بروح الابتكار وعزيمة التطوير، تأسست شركة الملك للتجارة والاستيراد عام 2008 لتغطية احتياجات السوق اليمني من المنتجات الطبية المتقدمة والارتقاء بخدمات القطاع الصحي. وعلى مدى سنوات مسيرتها، أدخلت الشركة منتجات تخصصية عالية الجودة في مجال التشخيص الطبي من كبرى المصادر العالمية، وتوسعت خدماتها لتشمل القطاعات التعليمية، والصناعات الدوائية، والقطاع العلمي ومستحضرات العناية.',
      en: 'With the spirit of innovation and determination for development, Al-Malek for Trading & Importing was established in 2008 to meet market needs for advanced medical products and elevate healthcare services in Yemen. Over the years, the company introduced specialized high-quality medical diagnostic solutions from leading global sources and expanded into education, pharmaceutical industries, scientific equipment, and beauty care.'
    },
    vision: {
      ar: 'أن نكون الشريك الاستراتيجي الأول في اليمن للحلول الطبية والدوائية ومستحضرات العناية، عبر تقديم تكنولوجيا تشخيصية وأدوية بمعايير جودة عالمية.',
      en: 'To be Yemen’s premier strategic partner in medical diagnostics, pharmaceuticals, and clinical beauty by delivering globally certified quality and service excellence.'
    },
    mission: {
      ar: 'تمكين المؤسسات الصحية والمختبرات والكوادر الطبية في جميع المحافظات اليمنية بأحدث الأجهزة والأدوية الموثوقة، مدعومةً بدعم فني ولوجستي متواصل.',
      en: 'Empowering hospitals, laboratories, and healthcare professionals across Yemen with dependable equipment and medicines backed by responsive technical and cold-chain support.'
    },
    values: {
      ar: 'الجودة المعتمدة، النزاهة والشفافية، الشراكة المستدامة مع المنظمات والقطاع الطبي، والابتكار المستمر لخدمة المجتمع.',
      en: 'Certified Quality, Integrity & Transparency, Sustainable Humanitarian & Clinical Partnerships, and Continuous Innovation.'
    },
    chairmanLabel: { ar: 'كلمة رئيس مجلس الإدارة', en: 'A Word From The Chairman' },
    chairmanName: { ar: 'رئيس مجلس الإدارة', en: 'Chairman of the Board' },
    chairmanImage: 'assets/images/about/Chairman.jpg',
    chairmanMessage: {
      ar: 'ندين بهذا النجاح والإنجازات المتواصلة — بتوفيق الله — إلى التفاني والإخلاص والاحترافية العالية لفريق العمل، والدعم المستمر من عملائنا الكرام. نحن ملتزمون دائماً تجاه شركاء نجاحنا بتقديم أفضل الخدمات، ومواصلة العمل الدؤوب والجهود الحثيثة لتحقيق مزيد من التطوير والتميز والابتكار.',
      en: 'We owe this success and continuous achievements, God willing, to the dedication, loyalty, and high professionalism of our team alongside the continuous support from our valued customers. We remain steadfastly committed to our partners in providing the finest services, driven by hard work to achieve greater development, excellence, and innovation.'
    }
  },
  milestones: [
    {
      id: 'ms-1',
      year: '2008',
      title: { ar: 'الانطلاقة والتأسيس', en: 'Company Foundation' },
      description: {
        ar: 'تأسيس شركة الملك للتجارة والاستيراد والبدء بتوريد أحدث المنتجات والأجهزة الطبية المتطورة للسوق اليمني.',
        en: 'Company startup in Yemen with advanced medical laboratory and diagnostic products.'
      }
    },
    {
      id: 'ms-2',
      year: '2016',
      title: { ar: 'الانضمام لمجموعة العالمية', en: 'Universal Group Membership' },
      description: {
        ar: 'أصبحت الشركة عضواً رسمياً في مجموعة العالمية (Universal Group) مما عزز قدراتها اللوجستية وانتشارها.',
        en: 'The company became a proud member of Universal Group, scaling logistics and strategic reach.'
      }
    },
    {
      id: 'ms-3',
      year: '2022',
      title: { ar: 'التوسع في القطاع الدوائي', en: 'Pharmaceutical Expansion' },
      description: {
        ar: 'توسيع نطاق عمل الشركة ليشمل الوكالات الدوائية العالمية ومستحضرات التجميل والعناية الطبية.',
        en: 'Expanded operations to cover major international pharmaceutical and dermocosmetic agencies.'
      }
    },
    {
      id: 'ms-4',
      year: '2026',
      title: { ar: 'ريادة وشراكات دولية', en: 'Nationwide Leadership' },
      description: {
        ar: 'مواصلة الريادة عبر فرعي صنعاء وعدن وشراكات استراتيجية مع أكثر من 13 منظمة دولية وإنسانية.',
        en: 'Leading nationwide healthcare supply across Sana’a & Aden alongside 13+ global humanitarian partners.'
      }
    }
  ],
  medicalProducts: [
    {
      id: 'med-1',
      name: { ar: 'Pentra-XL80', en: 'Pentra-XL80' },
      brand: 'HORIBA Medical',
      category: { ar: 'محلل أمراض الدم الآلي', en: 'Hematology Analyzer' },
      image: 'assets/images/medical/Pentra-XL80.png',
      summary: {
        ar: 'جهاز تحليل دم آلي عالي الكفاءة يعالج 80 عينة في الساعة مع 26 معياراً تحليلياً وشاشة لمس ملونة.',
        en: 'High-throughput automated hematology analyzer processing 80 samples/hour across 26 parameters with full-color LCD touch interface.'
      },
      specs: {
        ar: [
          'قدرة معالجة تصل إلى 80 عينة في الساعة',
          '26 معياراً دقيقاً لتحليل خلايا الدم',
          'سعة تحميل ذاتي عالية: 100 أنبوبة اختبار',
          'شاشة لمس LCD ملونة وواجهة استخدام سهلة',
          'ذاكرة تسجل حتى 10,000 نتيجة مع الرسوم البيانية'
        ],
        en: [
          'Throughput: 80 samples per hour',
          '26 comprehensive hematology parameters',
          'High self-loading capacity: 100 tubes',
          'Full-color LCD touch screen & intuitive UI',
          'Registers up to 10,000 results + graphics'
        ]
      }
    },
    {
      id: 'med-2',
      name: { ar: 'Microsemi-CRP', en: 'Microsemi-CRP' },
      brand: 'HORIBA Medical',
      category: { ar: 'تحليل الدم وبروتين CRP', en: 'CBC + CRP Analyzer' },
      image: 'assets/images/medical/Microsemi-CRP.png',
      summary: {
        ar: 'جهاز مدمج وفوري لفحص صورة الدم الكاملة مع قياس بروتين سي التفاعلي بدقة سريرية ومراقبة جودة متقدمة.',
        en: 'Compact point-of-care hematology & CRP analyzer with 200-patient histogram memory and Levey-Jennings QC tracking.'
      },
      specs: {
        ar: [
          'شاشة لمس ملونة بالكامل وسهلة التشغيل',
          'ذاكرة تتسع لـ 200 نتيجة مريض مع الرسوم البيانية (Histograms)',
          'رسوم Levey-Jennings لعرض نتائج ضبط الجودة حسب الترتيب',
          'تنبيهات فورية للتكرارية وضمان دقة القياس السريري'
        ],
        en: [
          'Full-color touch screen & easy-to-use interface',
          'Memory for 200 patient results with histograms',
          'Levey-Jennings QC graphics in measurement order',
          'Built-in repeatability alerts for reliable diagnostics'
        ]
      }
    },
    {
      id: 'med-3',
      name: { ar: 'iFlash 1800', en: 'iFlash 1800' },
      brand: 'YHLO',
      category: { ar: 'التحليل المناعي الكيميائي الضوئي', en: 'Chemiluminescence Immunoassay' },
      image: 'assets/images/medical/iFlash-yhlo.png',
      summary: {
        ar: 'نظام مناعي متطور بتقنية التلألؤ الكيميائي المباشر يصل إلى 300 اختبار/ساعة مع أكثر من 112 محلولاً متاحاً.',
        en: 'Direct acridinium ester chemiluminescence immunoassay system reaching 300 tests/hour with 112+ available assays.'
      },
      specs: {
        ar: [
          'تقنية التلألؤ الكيميائي المباشر (Acridinium Ester)',
          'سرعة إنتاجية تصل إلى 300 اختبار في الساعة',
          'أكثر من 112 نوعاً من المحاليل المخبرية المتوفرة',
          '30 موقعاً مبرداً للمحاليل (2–8 درجات مئوية)',
          '140 موقع عينة تشمل 15 موقعاً للحالات الطارئة STAT',
          'سعة 2000 وعاء تفاعل للتحميل المستمر دون توقف'
        ],
        en: [
          'Acridinium Ester labeled direct chemiluminescence',
          'Throughput up to 300 tests/hour',
          'More than 112 reagents available',
          '30 refrigerated reagent positions (2–8°C)',
          '140 sample positions including 15 STAT positions',
          '2,000 reaction vessel capacity for continuous loading'
        ]
      }
    }
  ],
  agencies: [
    { id: 'ag-1', name: 'ACI Pharmaceuticals', category: 'pharma', logo: 'assets/images/pharma/aci.png', note: { ar: 'أدوية متخصصة وعامة', en: 'Specialty & General Pharma' } },
    { id: 'ag-2', name: 'ACS Dobfar / Pharma', category: 'pharma', logo: 'assets/images/pharma/acs.png', note: { ar: 'مضادات حيوية وحقن معقمة', en: 'Antibiotics & Sterile Care' } },
    { id: 'ag-3', name: 'Bigena', category: 'beauty', logo: 'assets/images/pharma/bigena.png', note: { ar: 'عناية متخصصة بالبشرة', en: 'Specialized Skincare' } },
    { id: 'ag-4', name: 'LABO Suisse', category: 'beauty', logo: 'assets/images/pharma/labo.png', note: { ar: 'مستحضرات طبية سويسرية', en: 'Swiss Dermocosmetics' } },
    { id: 'ag-5', name: 'Mölnlycke Health Care', category: 'medical', logo: 'assets/images/pharma/molnlycke.png', note: { ar: 'حلول جراحية وعناية بالجروح', en: 'Surgical & Wound Care' } },
    { id: 'ag-6', name: 'PROCSIN', category: 'beauty', logo: 'assets/images/pharma/procsin.png', note: { ar: 'العناية الطبيعية والتجميل', en: 'Natural Beauty & Care' } },
    { id: 'ag-7', name: 'Samil Pharmaceutical', category: 'pharma', logo: 'assets/images/pharma/samil.png', note: { ar: 'مستحضرات العيون والأدوية', en: 'Ophthalmic & Clinical Pharma' } },
    { id: 'ag-8', name: 'Sinoz Cosmetics', category: 'beauty', logo: 'assets/images/pharma/sinoz.png', note: { ar: 'منتجات التجميل والحماية', en: 'Skincare & Sun Protection' } },
    { id: 'ag-9', name: 'Stallion Laboratories', category: 'pharma', logo: 'assets/images/pharma/stallion.png', note: { ar: 'مستحضرات دوائية معتمدة', en: 'Certified Formulations' } },
    { id: 'ag-10', name: 'Thompson Healthcare', category: 'pharma', logo: 'assets/images/pharma/thompson.png', note: { ar: 'مكملات وعلاجات طبية', en: 'Health Supplements & Care' } },
    { id: 'ag-11', name: 'Orion Pharma', category: 'pharma', logo: 'assets/images/pharma/orion.png', note: { ar: 'أدوية أوروبية عالية الجودة', en: 'European Pharmaceuticals' } }
  ],
  ida: {
    badge: { ar: 'شراكة عالمية استراتيجية', en: 'STRATEGIC GLOBAL ALLIANCE' },
    title: { ar: 'مؤسسة IDA الهولندية (IDA Foundation)', en: 'IDA Foundation' },
    image: 'assets/images/ida.png',
    description: {
      ar: 'تُعد مؤسسة IDA مؤسسة اجتماعية مستقلة رائدة في توفير الأدوية والمستلزمات الطبية للمؤسسات الصحية حول العالم بأفضل الأسعار الممكنة وجودة مضمونة. توزع المؤسسة أكثر من 3,000 منتج صحي في أكثر من 130 دولة، وتعمل مع وزارات الصحة والمنظمات الدولية والمستشفيات، انطلاقاً من مقرها الرئيسي في أمستردام ومستودعاتها في دبي وتيلبورغ ومكاتبها العالمية.',
      en: 'IDA Foundation is an independent social enterprise providing medicine and medical goods to healthcare organisations worldwide at fair, accessible prices. Distributing over 3,000 health products across more than 130 countries, IDA works with NGOs, Ministries of Health, and hospitals from its Amsterdam HQ, Dubai & Tilburg warehouses, and global offices.'
    },
    highlights: [
      { value: '+3,000', label: { ar: 'منتج صحي ودوائي', en: 'Health Products' } },
      { value: '+130', label: { ar: 'دولة حول العالم', en: 'Countries Served' } },
      { value: '+30', label: { ar: 'دولة تمثيل وكلاء', en: 'Agent Countries' } },
      { value: '225', label: { ar: 'موظفاً متعدد الثقافات', en: 'Global Specialists' } }
    ]
  },
  partners: [
    { id: 'pt-1', name: 'WHO', logo: 'assets/images/partners/who.png' },
    { id: 'pt-2', name: 'UNICEF', logo: 'assets/images/partners/unicef.png' },
    { id: 'pt-3', name: 'ICRC', logo: 'assets/images/partners/icrc.png' },
    { id: 'pt-4', name: 'IOM UN Migration', logo: 'assets/images/partners/iom.png' },
    { id: 'pt-5', name: 'FAO', logo: 'assets/images/partners/fao.png' },
    { id: 'pt-6', name: 'ADRA', logo: 'assets/images/partners/adra.png' },
    { id: 'pt-7', name: 'Islamic Relief', logo: 'assets/images/partners/islamic.png' },
    { id: 'pt-8', name: 'Medair', logo: 'assets/images/partners/medair.png' },
    { id: 'pt-9', name: 'Qatar Red Crescent', logo: 'assets/images/partners/qrc.png' },
    { id: 'pt-10', name: 'Qatar Charity', logo: 'assets/images/partners/qtarc.png' },
    { id: 'pt-11', name: 'Relief International', logo: 'assets/images/partners/relief.png' },
    { id: 'pt-12', name: 'International Rescue Committee', logo: 'assets/images/partners/rescue.png' },
    { id: 'pt-13', name: 'KSrelief Partner', logo: 'assets/images/partners/kfc.png' }
  ],
  news: [
    {
      id: 'nw-1',
      date: '2026-11-15',
      tag: { ar: 'تجهيزات مخبرية', en: 'Lab Diagnostics' },
      title: {
        ar: 'توريد دفعة جديدة من أجهزة iFlash 1800 للمختبرات المركزية',
        en: 'New Deployment of iFlash 1800 Analyzers for Central Laboratories'
      },
      summary: {
        ar: 'دعم القطاع التشخيصي بأحدث منظومات التلألؤ الكيميائي السريع مع تدريب كامل للكوادر الفنية.',
        en: 'Strengthening diagnostic capacity with automated chemiluminescence analyzers and full engineer training.'
      },
      image: 'assets/images/generated/hero-medical.jpg'
    },
    {
      id: 'nw-2',
      date: '2026-10-20',
      tag: { ar: 'القطاع الدوائي', en: 'Pharmaceuticals' },
      title: {
        ar: 'تعزيز سلسلة التوريد المبرد للأدوية الحيوية في صنعاء وعدن',
        en: 'Expanding Cold-Chain Pharmaceutical Distribution in Sana’a & Aden'
      },
      summary: {
        ar: 'تطوير مستودعات التخزين المبرد لضمان سلامة وفعالية المستحضرات الدوائية وفق معايير الجودة العالمية.',
        en: 'Upgrading temperature-controlled warehousing to guarantee pharmaceutical efficacy across all governorates.'
      },
      image: 'assets/images/generated/hero-pharma.jpg'
    },
    {
      id: 'nw-3',
      date: '2026-09-08',
      tag: { ar: 'شراكات دولية', en: 'Partnerships' },
      title: {
        ar: 'استمرار التعاون الإمدادي مع المنظمات الصحية والإنسانية الدولية',
        en: 'Continued Medical Supply Cooperation with International Health Partners'
      },
      summary: {
        ar: 'تأمين احتياجات المستشفيات والمراكز الصحية من المحاليل والأدوية الأساسية بالتعاون مع شركائنا الدوليين.',
        en: 'Delivering essential medicines and diagnostic kits to hospitals in coordination with international relief agencies.'
      },
      image: 'assets/images/generated/hero-beauty.jpg'
    }
  ]
};

// Static UI dictionary (fixed interface labels)
const UI_LABELS = {
  ar: {
    navHome: 'الرئيسية',
    navServices: 'القطاعات',
    navAbout: 'من نحن',
    navMedical: 'الأجهزة الطبية',
    navPharma: 'الوكالات',
    navPartners: 'الشركاء',
    navNews: 'الأخبار',
    navContact: 'تواصل معنا',
    langSwitch: 'EN',
    langSwitchTitle: 'Switch to English',
    btnQuote: 'طلب عرض سعر',
    servicesSubtitle: 'قطاعات أعمالنا',
    servicesTitle: 'ماذا نقدم للقطاع الصحي؟',
    servicesDesc: 'ثلاثة قطاعات متكاملة تجمع بين التكنولوجيا المخبرية، الأدوية المعتمدة، ومستحضرات التجميل الطبية.',
    tabWho: 'من نحن',
    tabVision: 'رؤيتنا',
    tabMission: 'رسالتنا',
    tabValues: 'قيمنا',
    milestonesBadge: 'مسيرة التميز',
    milestonesTitle: 'محطات تاريخية في نمو الشركة',
    medicalBadge: 'قطاع المختبرات الطبية',
    medicalTitle: 'أحدث الأجهزة التشخيصية والمخبرية',
    medicalDesc: 'تقنيات مخبرية عالمية معتمدة مزودة بالدعم الفني وقطع الغيار والمحاليل الأصلية.',
    btnSpecs: 'المواصفات والتفاصيل',
    btnRequestDevice: 'طلب عرض لهذا الجهاز',
    specsModalTitle: 'المواصفات الفنية الكاملة',
    pharmaBadge: 'الوكالات العالمية',
    pharmaTitle: 'شركاؤنا في الصناعات الدوائية والتجميلية',
    filterAll: 'الكل',
    filterPharma: 'الأدوية',
    filterMedical: 'المستلزمات الجراحية',
    filterBeauty: 'التجميل والعناية',
    partnersBadge: 'شركاء النجاح والعمل الإنساني',
    partnersTitle: 'نفخر بثقة المنظمات الدولية والإنسانية',
    newsBadge: 'المركز الإعلامي',
    newsTitle: 'أحدث الأخبار والمستجدات',
    contactBadge: 'تواصل معنا',
    contactTitle: 'يسعدنا استلام استفساراتكم وطلبات التوريد',
    contactDesc: 'فريقنا التجاري والهندسي في صنعاء وعدن جاهز لخدمتكم وتقديم الاستشارات وعروض الأسعار.',
    branchSanaaTitle: 'المركز الرئيسي — صنعاء',
    branchAdenTitle: 'فرع عدن',
    formFirstName: 'الاسم الكامل',
    formOrg: 'المستشفى / المختبر / الجهة',
    formEmail: 'البريد الإلكتروني',
    formPhone: 'رقم الهاتف',
    formSector: 'القطاع المطلوب',
    formMessage: 'تفاصيل الطلب أو الرسالة',
    formSubmit: 'إرسال الطلب الآن',
    formSuccess: 'تم استلام رسالتك بنجاح! سيتواصل معك فريق شركة الملك في أقرب وقت.',
    footerLinks: 'روابط سريعة',
    footerContact: 'معلومات التواصل',
    footerSocial: 'تابعنا على',
    footerGroupNote: 'إحدى شركات مجموعة العالمية (Universal Group)',
    closeModal: 'إغلاق',
    sectorOptMedical: 'أجهزة ومحاليل المختبرات الطبية',
    sectorOptPharma: 'المنتجات والوكالات الدوائية',
    sectorOptBeauty: 'مستحضرات التجميل والعناية',
    sectorOptOther: 'شراكة أو مناقصة / أخرى'
  },
  en: {
    navHome: 'Home',
    navServices: 'Sectors',
    navAbout: 'About',
    navMedical: 'Medical Labs',
    navPharma: 'Agencies',
    navPartners: 'Partners',
    navNews: 'Updates',
    navContact: 'Contact',
    langSwitch: 'عربي',
    langSwitchTitle: 'التبديل إلى العربية',
    btnQuote: 'Get a Quote',
    servicesSubtitle: 'OUR SECTORS',
    servicesTitle: 'What We Provide',
    servicesDesc: 'Three integrated healthcare divisions combining diagnostic innovation, certified pharmaceuticals, and dermocosmetics.',
    tabWho: 'Who We Are',
    tabVision: 'Our Vision',
    tabMission: 'Our Mission',
    tabValues: 'Core Values',
    milestonesBadge: 'OUR JOURNEY',
    milestonesTitle: 'Key Milestones Since 2008',
    medicalBadge: 'MEDICAL LABS SECTOR',
    medicalTitle: 'Latest Diagnostic & Lab Systems',
    medicalDesc: 'Globally certified analyzers backed by installation, reagents supply, and dedicated biomedical engineering.',
    btnSpecs: 'Specs & Details',
    btnRequestDevice: 'Request Quote for Device',
    specsModalTitle: 'Full Technical Specifications',
    pharmaBadge: 'GLOBAL AGENCIES',
    pharmaTitle: 'Pharmaceutical & Beauty Agencies',
    filterAll: 'All Brands',
    filterPharma: 'Pharmaceuticals',
    filterMedical: 'Surgical & Medical',
    filterBeauty: 'Beauty & Care',
    partnersBadge: 'HUMANITARIAN & GLOBAL PARTNERS',
    partnersTitle: 'Trusted by Leading International Organizations',
    newsBadge: 'LATEST UPDATES',
    newsTitle: 'News & Highlights',
    contactBadge: 'GET IN TOUCH',
    contactTitle: 'Connect With Our Commercial & Technical Teams',
    contactDesc: 'Our offices in Sana’a and Aden are ready to support your hospital, lab, pharmacy, or procurement needs.',
    branchSanaaTitle: "Sana'a Head Office",
    branchAdenTitle: 'Aden Branch',
    formFirstName: 'Full Name',
    formOrg: 'Hospital / Lab / Organization',
    formEmail: 'Email Address',
    formPhone: 'Phone Number',
    formSector: 'Relevant Sector',
    formMessage: 'Inquiry Details',
    formSubmit: 'Send Message',
    formSuccess: 'Thank you! Your inquiry has been received and saved for our team to review.',
    footerLinks: 'Quick Links',
    footerContact: 'Contact Us',
    footerSocial: 'Social Media',
    footerGroupNote: 'Proud Member of Universal Group',
    closeModal: 'Close',
    sectorOptMedical: 'Medical Lab Devices & Reagents',
    sectorOptPharma: 'Pharmaceutical Products',
    sectorOptBeauty: 'Beauty & Dermocosmetics',
    sectorOptOther: 'Partnership / Tender / Other'
  }
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function deepMerge(target, source) {
  if (!source || typeof source !== 'object') return target;
  const output = Array.isArray(target) ? [...target] : { ...target };
  Object.keys(source).forEach((key) => {
    if (Array.isArray(source[key])) {
      output[key] = deepClone(source[key]);
    } else if (source[key] && typeof source[key] === 'object' && target[key] && typeof target[key] === 'object' && !Array.isArray(target[key])) {
      output[key] = deepMerge(target[key], source[key]);
    } else {
      output[key] = source[key];
    }
  });
  return output;
}

function getCmsData() {
  try {
    const raw = localStorage.getItem(CMS_STORAGE_KEY);
    if (!raw) return deepClone(DEFAULT_CMS_DATA);
    const parsed = JSON.parse(raw);
    return deepMerge(deepClone(DEFAULT_CMS_DATA), parsed);
  } catch (e) {
    console.warn('CMS read fallback:', e);
    return deepClone(DEFAULT_CMS_DATA);
  }
}

function saveCmsData(data) {
  localStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(data));
}

function resetCmsData() {
  localStorage.removeItem(CMS_STORAGE_KEY);
  return deepClone(DEFAULT_CMS_DATA);
}

function getLang(data) {
  const saved = localStorage.getItem(CMS_LANG_KEY);
  if (saved === 'ar' || saved === 'en') return saved;
  return (data && data.appearance && data.appearance.defaultLang) || 'ar';
}

function setLang(lang) {
  localStorage.setItem(CMS_LANG_KEY, lang === 'en' ? 'en' : 'ar');
}

function tField(val, lang) {
  if (val == null) return '';
  if (typeof val === 'string') return val;
  return val[lang] || val.ar || val.en || '';
}

function getInboxMessages() {
  try {
    const raw = localStorage.getItem(CMS_INBOX_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveInboxMessage(msg) {
  const list = getInboxMessages();
  list.unshift({
    id: 'msg-' + Date.now(),
    createdAt: new Date().toISOString(),
    read: false,
    ...msg
  });
  localStorage.setItem(CMS_INBOX_KEY, JSON.stringify(list));
  return list;
}

function getAdminAuth() {
  try {
    const raw = localStorage.getItem(CMS_AUTH_KEY);
    return raw ? { ...DEFAULT_ADMIN_AUTH, ...JSON.parse(raw) } : { ...DEFAULT_ADMIN_AUTH };
  } catch {
    return { ...DEFAULT_ADMIN_AUTH };
  }
}

function saveAdminAuth(auth) {
  localStorage.setItem(CMS_AUTH_KEY, JSON.stringify(auth));
}
