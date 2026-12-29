/* =========================================================
   Abdulrahman Samir Mahyoub — Portfolio Data Store
   Single source of truth with localStorage CMS persistence
   ========================================================= */

(function () {
  const STORAGE_KEY = 'asm_portfolio_data_v11';
  const AUTH_KEY = 'asm_portfolio_admin_session_v1';

  const DEFAULT_DATA = {
    meta: {
      adminPassword: '2026',
      defaultLang: 'ar',
      updatedAt: '2026-12-28'
    },
    profile: {
      nameAr: 'عبدالرحمن سمير عبدالله مهيوب',
      nameEn: 'Abdulrahman Samir Abdullah Mahyoub',
      brandAr: 'عبدالرحمن مهيوب',
      brandEn: 'A. Mahyoub',
      initials: 'AM',
      titleAr: 'خريج تقنية معلومات (IT) | مطور واجهات أمامية وتطبيقات',
      titleEn: 'IT Graduate | Front-End & Mobile App Developer',
      rolesAr: [
        'مطور واجهات أمامية (Front-End)',
        'مطور تطبيقات جوال Flutter & Firebase',
        'خريج نظم معلومات وتقنية حاسوب (IT)',
        'مصمم لوحات تحكم وأنظمة إدارية'
      ],
      rolesEn: [
        'Front-End Web Developer',
        'Flutter & Firebase Mobile Developer',
        'IT & Information Systems Graduate',
        'Admin Dashboards & CMS Architect'
      ],
      locationAr: 'اليمن — صنعاء',
      locationEn: "Sana'a, Yemen",
      experienceYears: '1',
      clientsCount: '5',
      availabilityAr: 'متاح للمشاريع والعمل الحر · دورة جارية في شركة العالمية',
      availabilityEn: 'Available for Work · Training at Universal Group',
      photo: 'assets/images/profile.jpg',
      heroSummaryAr: 'خريج تقنية معلومات ونظم معلومات شغوف بتطوير الواجهات الأمامية وتطبيقات الجوال، أجمع بين جودة التصميم وسرعة الأداء وخبرة عملية في خدمة العملاء والمبيعات.',
      heroSummaryEn: 'Information Systems & IT graduate passionate about Front-End and mobile app development — blending crisp visual craft, responsive performance, and hands-on customer service experience.',
      aboutAr: 'أنا عبدالرحمن سمير عبدالله مهيوب، خريج بكالوريوس نظم معلومات من كلية الهندسة والحاسبات بجامعة الملكة أروى (2022 – 2026) في صنعاء، اليمن، وأتلقى حالياً دورة تدريبية في شركة العالمية. شغوف بتطوير الواجهات الأمامية (Front-End) وتطبيقات الجوال باستخدام HTML5 وCSS3 وJavaScript وFlutter وFirebase، وأمتلك خبرة عملية في خدمة العملاء والمبيعات والتنسيق مع الفرق وحل المشكلات، مع التزام مستمر بالتعلم والتطوير لبناء منتجات رقمية تركز على تجربة المستخدم.',
      aboutEn: "I'm Abdulrahman Samir Abdullah Mahyoub, a B.Sc. Information Systems graduate from the Faculty of Engineering & Computing at Queen Arwa University (2022–2026), Sana'a, Yemen, currently enrolled in a training course at Universal Group. Passionate about Front-End web and mobile app development using HTML5, CSS3, JavaScript, Flutter, and Firebase, backed by real-world experience in customer service, sales, teamwork, and problem-solving."
    },
    stats: {
      projectsLabelAr: 'مشاريع منجزة',
      projectsLabelEn: 'Completed Projects',
      yearsLabelAr: 'سنة خبرة عملية',
      yearsLabelEn: 'Year of Experience',
      techCount: '12',
      techLabelAr: 'تقنية وأداة متقنة',
      techLabelEn: 'Core Technologies',
      satisfaction: '100',
      satisfactionLabelAr: 'التزام بالجودة والتسليم',
      satisfactionLabelEn: 'Quality Commitment'
    },
    contact: {
      phone: '776747771',
      whatsapp: '967776747771',
      email: 'a776747771@gmail.com',
      locationAr: 'صنعاء، اليمن',
      locationEn: "Sana'a, Yemen"
    },
    social: {
      github: 'https://github.com/abdulrahman-sm',
      linkedin: '',
      instagram: 'https://www.instagram.com/9tt_d',
      twitter: '',
      behance: '',
      website: ''
    },
    cv: {
      fileData: '',
      fileName: '',
      externalUrl: ''
    },
    projects: [
      {
        id: 'almalek',
        nameAr: 'شركة المالك للتجارة والاستيراد',
        nameEn: 'Al-Malek Trading & Importing Co.',
        category: 'web',
        year: '2026',
        logo: 'assets/images/projects/almalek-logo.png',
        logoPlate: true,
        cover: 'assets/images/projects/almalek-cover.jpg',
        url: 'almalek-website/index.html',
        urlLabelAr: 'افتح الموقع',
        urlLabelEn: 'Open Website',
        shortAr: 'موقع مؤسسي فاخر لشركة متخصصة في المختبرات الطبية والأدوية ومستحضرات التجميل الطبية في اليمن منذ 2008 مع لوحة تحكم CMS كاملة.',
        shortEn: 'Corporate showcase for a leading medical laboratories, pharmaceuticals & dermocosmetics importer in Yemen since 2008, powered by a full CMS admin panel.',
        featuresAr: [
          'شاشة دخول سينمائية وتصميم متجاوب بالكامل',
          'لوحة تحكم إدارية مخفية لإدارة الشركاء والمنتجات والمحتوى',
          'عرض احترافي لقطاعات الطب والأدوية والعناية بالبشرة',
          'متجر/كتالوج منظم وسريع التصفح على الجوال والكمبيوتر'
        ],
        featuresEn: [
          'Cinematic splash screen and fully responsive layout',
          'Hidden CMS admin dashboard for managing partners & content',
          'Dedicated sections for medical, pharma & dermocosmetics lines',
          'Fast, clean catalog optimized for mobile and desktop'
        ],
        tech: ['HTML5', 'CSS3', 'JavaScript', 'CMS Store', 'Admin Panel'],
        accent: '#e11d48',
        featured: true
      },
      {
        id: 'ycta',
        nameAr: 'النادي اليمني للسياحة والسيارات (YCTA)',
        nameEn: 'Yemen Club for Touring & Automobile',
        category: 'web',
        year: '2026',
        logo: 'assets/images/projects/ycta-logo.png',
        logoPlate: true,
        cover: 'assets/images/projects/ycta-cover.jpg',
        url: 'ycta-website/index.html',
        urlLabelAr: 'افتح الموقع',
        urlLabelEn: 'Open Website',
        shortAr: 'بوابة رقمية رسمية لعضو الاتحادين الدوليين FIA وAIT لخدمات رخص القيادة الدولية ودفاتر المرور الجمركي مع نظام أخبار ولوحة إدارة.',
        shortEn: 'Official web portal for the FIA & AIT member club offering International Driving Permits & Carnet de Passages, complete with a news portal and admin panel.',
        featuresAr: [
          'دعم تعدد اللغات (عربي / إنجليزي) بتبديل فوري',
          'قسم أخبار ديناميكي مع صفحة تفاصيل مستقلة لكل خبر',
          'لوحة تحكم إدارية مخفية لإضافة الأخبار وتعديل البيانات',
          'عرض واضح لشروط واستخراج رخصة القيادة الدولية والدفتر الجمركي'
        ],
        featuresEn: [
          'Instant bilingual support (Arabic RTL / English LTR)',
          'Dynamic news hub with dedicated detail pages',
          'Hidden admin panel to publish news and update content',
          'Clear guides for IDP licenses and Carnet de Passages'
        ],
        tech: ['HTML5', 'CSS3', 'JavaScript', 'i18n RTL/LTR', 'Admin Panel'],
        accent: '#0284c7',
        featured: true
      },
      {
        id: 'global-insurance',
        nameAr: 'شركة جلوبال للتأمين',
        nameEn: 'Global Insurance Co.',
        category: 'web',
        year: '2026',
        logo: 'assets/images/projects/global-logo.png',
        logoPlate: true,
        cover: '',
        url: 'global-insurance/index.html',
        urlLabelAr: 'افتح الموقع',
        urlLabelEn: 'Open Website',
        shortAr: 'موقع رسمي متكامل لشركة جلوبال للتأمين (إحدى شركات مجموعة العالمية) بهوية بصرية موثوقة، ترجمة متعددة اللغات ولوحة تحكم.',
        shortEn: 'Full corporate website for Global Insurance Co. (Universal Group) featuring a trustworthy brand presence, multilingual translation & admin dashboard.',
        featuresAr: [
          'هوية بصرية احترافية متناسقة مع شعار الشركة ومجموعة العالمية',
          'نظام ترجمة ديناميكي عربي / إنجليزي',
          'لوحة تحكم إدارية مستقلة لإدارة خدمات وعروض التأمين',
          'واجهة سريعة وخفيفة متوافقة مع جميع أحجام الشاشات'
        ],
        featuresEn: [
          'Polished corporate identity aligned with Universal Group',
          'Dynamic Arabic / English translation engine',
          'Dedicated admin panel for managing insurance services',
          'Lightweight responsive UI across all devices'
        ],
        tech: ['HTML5', 'CSS3', 'JavaScript', 'Translations', 'Admin Panel'],
        accent: '#7c3aed',
        featured: true
      },
      {
        id: 'warrad',
        nameAr: 'تطبيق ورّد — إدارة المبيعات والديون والمخزون',
        nameEn: 'Warrad — Sales, Debts & Inventory Manager App',
        category: 'app',
        year: '2026',
        logo: 'assets/images/projects/warrad-logo.png',
        logoPlate: false,
        cover: 'assets/images/projects/warrad-logo.png',
        url: '',
        urlLabelAr: 'تفاصيل التطبيق',
        urlLabelEn: 'View App Details',
        shortAr: 'تطبيق جوال متكامل مبني بـ Flutter وFirebase لإدارة المبيعات النقدية والآجلة والديون والعملاء والمخزون والباركود والفواتير لجميع أنواع المتاجر والتجّار.',
        shortEn: 'Full-stack Flutter & Firebase mobile app for all types of shops and merchants — managing cash & credit sales, customer debts, inventory, expiry dates, barcode scanning, PDF invoices, and financial analytics.',
        featuresAr: [
          'هوية وشعار جديد كلياً (ورّد) يدعم أكثر من 20 نشاطاً تجارياً و10 عملات عربية وعالمية',
          'ربط سحابي آمن مع Firebase Auth وCloud Firestore وقواعد حماية مخصصة لكل متجر',
          'إدارة العملاء والديون وسندات القبض والمشتريات والمرتجعات والموردين والبيع النقدي والمصروفات',
          'تكامل مباشر مع واتساب للتواصل والتذكيرات الذكية مع تطبيع أرقام اليمن والسعودية تلقائياً',
          'تصدير جداول العملاء والأرصدة بصيغة CSV/Excel متوافقة مع العربية (UTF-8 BOM) وفواتير PDF ورسوم بيانية',
          'ماسح باركود مدمج، تتبع تواريخ الإنتاج والانتهاء، قفل بالبصمة، نسخ احتياطي واستعادة، ولوحة أدمن للاشتراكات'
        ],
        featuresEn: [
          'Refreshed brand & icon (Warrad) supporting 20+ business types and 10 regional & global currencies',
          'Secure cloud backend with Firebase Auth, Cloud Firestore & strict per-merchant security rules',
          'Customers, debts, fast payments, cash sales, returns, purchases, suppliers & expenses management',
          'Built-in WhatsApp integration & smart reminders with automatic Yemen/Saudi phone normalization',
          'Arabic-ready CSV/Excel exports (UTF-8 BOM), PDF invoices & interactive financial charts',
          'Barcode scanner, production & expiry tracking, biometric lock, backup/restore & admin subscription panel'
        ],
        tech: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'WhatsApp', 'CSV/Excel', 'PDF'],
        accent: '#b91c1c',
        featured: true
      },
      {
        id: 'nana-cornerr',
        nameAr: 'NaNa Corner — فخامة الشوكولاتة البلجيكية والضيافة',
        nameEn: 'NaNa Corner — Luxury Chocolate & Royal Events',
        category: 'ecommerce',
        year: '2026',
        logo: 'assets/images/projects/nana-logo.jpg',
        logoPlate: true,
        cover: 'assets/images/projects/nana-cover.jpg',
        url: 'chocolate-store/index.html',
        urlLabelAr: 'افتح موقع NaNa Corner',
        urlLabelEn: 'Open NaNa Corner',
        shortAr: 'تجربة فخامة شوكولاتة بلجيكية وضيافة ملكية لـ NaNa Corner (@nana_cornerr) في صنعاء — ألوان الكاكاو والذهب المذاب، 24 صورة حقيقية 100% من إنستجرام، تحريك GSAP Parallax مرتبط بالتمرير، مبدّل ثيمات تفاعلي، معرض 3D و4 ريلز مدمجة.',
        shortEn: 'Molten-chocolate & gold luxury showcase for NaNa Corner (@nana_cornerr) in Sana\'a — 100% real Instagram work (24 photos + 4 embedded reels), scroll-linked GSAP parallax, interactive event theme switcher, Swiper 3D Coverflow & WhatsApp booking.',
        featuresAr: [
          'هوية شوكولاتة بلجيكية فاخرة (إسبريسو داكن + ذهب مذاب + كريمة ناعمة) مع ذرات ذهب متحركة',
          'تحريك مرتبط بالتمرير (GSAP ScrollTrigger Parallax) وبطاقات 3D Tilt وإضاءة تتبع المؤشر',
          '24 صورة حقيقية 100% من إنستجرام (بدون أي صور تجريبية) + مبدّل ثيمات الحفلات التفاعلي',
          'معرض 3D Coverflow + شريطا سينما متحركان + 4 ريلز مدمجة رسمياً + سلة وحجز واتساب'
        ],
        featuresEn: [
          'Unmistakable luxury chocolate palette (espresso dark, molten gold & warm cream)',
          'Scroll-driven GSAP ScrollTrigger parallax, 3D tilt cards & golden cursor halo',
          '24 real Instagram photos (zero stock/AI images) + interactive event theme switcher',
          'Swiper 3D Coverflow, dual infinite filmstrips, 4 official Instagram reels & WhatsApp booking'
        ],
        tech: ['HTML5', 'CSS3', 'GSAP ScrollTrigger', 'Swiper 3D', 'Instagram Embeds', 'WhatsApp'],
        accent: '#DFB468',
        featured: true
      }
    ],
    skills: [
      { id: 's1', nameAr: 'HTML5 / CSS3 / التصميم المتجاوب (Responsive)', nameEn: 'HTML5 / CSS3 / Responsive Design', category: 'web', level: 94 },
      { id: 's2', nameAr: 'JavaScript (ES6+) وتطوير الواجهات الأمامية', nameEn: 'JavaScript (ES6+) & Front-End Dev', category: 'web', level: 88 },
      { id: 's3', nameAr: 'Flutter & Dart لتطبيقات الجوال', nameEn: 'Flutter & Dart Mobile Apps', category: 'mobile', level: 86 },
      { id: 's4', nameAr: 'Firebase Auth & Cloud Firestore', nameEn: 'Firebase Auth & Cloud Firestore', category: 'backend', level: 84 },
      { id: 's5', nameAr: 'لوحات التحكم وأنظمة إدارة المحتوى CMS', nameEn: 'Admin Dashboards & CMS Systems', category: 'web', level: 92 },
      { id: 's6', nameAr: 'Git & GitHub / Visual Studio Code', nameEn: 'Git, GitHub & Visual Studio Code', category: 'tools', level: 85 },
      { id: 's7', nameAr: 'Microsoft Office وتحرير وتعديل الصور', nameEn: 'Microsoft Office & Image Editing', category: 'design', level: 88 },
      { id: 's8', nameAr: 'UI/UX والهويات متعددة اللغات RTL/LTR', nameEn: 'UI/UX & Bilingual RTL/LTR Design', category: 'design', level: 90 },
      { id: 's9', nameAr: 'قواعد البيانات SQL ونظم المعلومات', nameEn: 'SQL Databases & Information Systems', category: 'backend', level: 84 },
      { id: 's10', nameAr: 'خدمة العملاء، المبيعات، والعمل الجماعي', nameEn: 'Customer Service, Sales & Teamwork', category: 'design', level: 93 },
      { id: 's11', nameAr: 'إدارة الوقت وحل المشكلات وتنظيم المحتوى', nameEn: 'Time Management & Problem Solving', category: 'tools', level: 91 },
      { id: 's12', nameAr: 'اللغات: العربية (أم) · الإنجليزية (B1 قيد التطوير)', nameEn: 'Languages: Arabic (Native) · English (B1)', category: 'tools', level: 70 }
    ],
    timeline: [
      {
        id: 't_universal',
        type: 'experience',
        periodAr: 'الحالي (قيد التدريب)',
        periodEn: 'Current (In Progress)',
        titleAr: 'دورة تدريبية — شركة العالمية',
        titleEn: 'Training Course — Universal Group',
        orgAr: 'مجموعة العالمية — صنعاء، اليمن',
        orgEn: "Universal Group — Sana'a, Yemen",
        descAr: 'برنامج تدريبي وتطويري جاري حالياً في شركة العالمية لتعزيز المهارات العملية والتقنية في بيئة العمل المؤسسي.',
        descEn: 'Currently enrolled in a practical training program at Universal Group to strengthen technical and workplace skills.'
      },
      {
        id: 't1',
        type: 'experience',
        periodAr: '2025 — الحالي',
        periodEn: '2025 — Present',
        titleAr: 'خبرة عملية ومشاريع في تقنية المعلومات (Web & App)',
        titleEn: 'Practical IT Projects — Front-End & Mobile Dev',
        orgAr: 'عمل حر ومشاريع عملية — صنعاء',
        orgEn: "Freelance & Practical Projects — Sana'a",
        descAr: 'تطوير صفحات ويب متجاوبة باستخدام HTML وCSS وJavaScript، واستخدام VS Code وGit/GitHub لإدارة المشاريع، بالإضافة إلى بناء مواقع شركات ومتجر إلكتروني وتطبيق Flutter & Firebase مع لوحات تحكم.',
        descEn: 'Developing responsive websites with HTML, CSS & JavaScript, managing code via VS Code & Git/GitHub, and shipping corporate websites, e-commerce, and a Flutter & Firebase app with admin panels.'
      },
      {
        id: 't_cs',
        type: 'experience',
        periodAr: 'خبرة عملية',
        periodEn: 'Work Experience',
        titleAr: 'موظف خدمة عملاء ومبيعات',
        titleEn: 'Customer Service & Sales Representative',
        orgAr: 'العمليات وخدمة العملاء',
        orgEn: 'Operations & Customer Experience',
        descAr: 'التعامل مع استفسارات العملاء وتقديم معلومات المنتجات، متابعة الطلبات وحل مشكلات الشراء، التنسيق مع فريق العمل، والمساهمة في متابعة المبيعات وتحسين تجربة العملاء ورضاهم.',
        descEn: 'Handling inquiries and product guidance, following up on orders and resolving purchase issues, coordinating with teams, supporting sales, and improving overall customer satisfaction.'
      },
      {
        id: 't2',
        type: 'education',
        periodAr: '2022 – 2026 (تخرج)',
        periodEn: '2022 – 2026 (Graduated)',
        titleAr: 'بكالوريوس نظم معلومات',
        titleEn: 'B.Sc. in Information Systems',
        orgAr: 'جامعة الملكة أروى — كلية الهندسة والحاسبات، صنعاء',
        orgEn: "Queen Arwa University — Faculty of Engineering & Computing, Sana'a",
        descAr: 'دراسة أكاديمية وتطبيقية شاملة في نظم المعلومات وتقنية الحاسوب، قواعد البيانات، هندسة البرمجيات، وتطوير تطبيقات الويب والجوال.',
        descEn: 'Comprehensive academic foundation in information systems, databases, software engineering, and web & mobile application development.'
      }
    ],
    certificates: [
      {
        id: 'cert_universal',
        titleAr: 'دورة تدريبية — شركة العالمية (قيد التدريب)',
        titleEn: 'Training Course — Universal Group (In Progress)',
        issuerAr: 'شركة / مجموعة العالمية — صنعاء',
        issuerEn: 'Universal Group — Sana\'a',
        date: '2026 · جارية حالياً',
        link: '',
        image: ''
      }
    ]
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_DATA);
      const parsed = JSON.parse(raw);
      return mergeDefaults(parsed, DEFAULT_DATA);
    } catch (e) {
      console.warn('Portfolio data load fallback:', e);
      return clone(DEFAULT_DATA);
    }
  }

  function mergeDefaults(saved, defaults) {
    const out = clone(defaults);
    if (!saved || typeof saved !== 'object') return out;
    Object.keys(saved).forEach((key) => {
      if (Array.isArray(saved[key])) {
        out[key] = saved[key];
      } else if (saved[key] && typeof saved[key] === 'object' && defaults[key] && !Array.isArray(defaults[key])) {
        out[key] = Object.assign({}, defaults[key], saved[key]);
      } else if (saved[key] !== undefined) {
        out[key] = saved[key];
      }
    });
    return out;
  }

  function saveData(data) {
    data.meta = data.meta || {};
    data.meta.updatedAt = new Date().toISOString().slice(0, 10);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  }

  function resetData() {
    localStorage.removeItem(STORAGE_KEY);
    return clone(DEFAULT_DATA);
  }

  function isAuthenticated() {
    return sessionStorage.getItem(AUTH_KEY) === 'true';
  }

  function login(password) {
    const data = loadData();
    const expected = (data.meta && data.meta.adminPassword) || '2026';
    if (String(password) === String(expected)) {
      sessionStorage.setItem(AUTH_KEY, 'true');
      return true;
    }
    return false;
  }

  function logout() {
    sessionStorage.removeItem(AUTH_KEY);
  }

  function getStorageUsageKB() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || '';
      return Math.round((raw.length * 2) / 1024);
    } catch (e) {
      return 0;
    }
  }

  function uid(prefix) {
    return (prefix || 'id') + '_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 6);
  }

  window.PortfolioStore = {
    STORAGE_KEY,
    DEFAULT_DATA,
    loadData,
    saveData,
    resetData,
    isAuthenticated,
    login,
    logout,
    getStorageUsageKB,
    uid
  };
})();
