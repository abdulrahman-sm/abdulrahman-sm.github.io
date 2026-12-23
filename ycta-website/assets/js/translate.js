/* ═══════════════════════════════════════════════════
   YCTA — Translation System
   Supports: Arabic (default) ↔ English
   ═══════════════════════════════════════════════════ */

const translations = {
  ar: {
    // Logo
    logo_name: 'النادي اليمني',

    // Nav
    nav_home: 'الرئيسية',
    nav_about: 'من نحن',
    nav_services: 'خدماتنا',
    nav_book: 'دفتر المرور',
    nav_license: 'الرخص الدولية',
    nav_branches: 'فروعنا',
    nav_news: 'الأخبار',
    nav_contact: 'تواصل معنا',

    // Hero
    hero_badge: 'إحدى شركات مجموعة العالمية · Universal Group',
    hero_title_1: 'النادي اليمني',
    hero_title_2: 'للسياحة والسيارات',
    hero_desc: 'عضو في الاتحاد الدولي للسيارات (FIA) والاتحاد الدولي للسياحة (AIT) — نقدم خدمات دولية معتمدة منذ عام 1990',
    hero_btn1: 'دفتر المرور الجمركي',
    hero_btn2: 'الرخص الدولية',
    stat_since: 'تأسس عام',
    stat_countries: 'دولة معتمدة',
    stat_unions: 'اتحادات دولية',
    stat_branches: 'فروع ووكلاء',
    hvc_title: 'خدمات معتمدة دولياً',
    hvc_sub: 'FIA · AIT · ARSO · IRU',

    // About
    about_tag: 'من نحن',
    about_title: 'النادي اليمني للسياحة والسيارات',
    about_sub: 'شركة خدمية خاصة متخصصة بعضوية الاتحادات الدولية الكبرى',
    about_lead: 'كعضو في الاتحاد الدولي للسيارات (FIA)، والاتحاد الدولي للسياحة (AIT)، وحيازته على عضوية المنظمة العربية للسلامة المرورية (ARSO)، ينفرد النادي اليمني بتقديم خدمات متعددة ومعتمدة دولياً.',
    about_member: 'عضو معتمد',
    af1_title: 'رخص قيادة دولية معتمدة',
    af1_desc: 'لقيادة السيارات في مختلف أنحاء العالم',
    af2_title: 'دفاتر المرور الجمركية "تربتيك"',
    af2_desc: 'تمكن حاملها من السفر بسيارته عبر مختلف الدول',
    af3_title: 'تمثيل الأندية الدولية',
    af3_desc: 'الممثل الرسمي للأندية العالمية في اليمن',
    af4_title: 'التأمين على السيارات',
    af4_desc: 'للسيارات الداخلة إلى الجمهورية اليمنية',
    af5_title: 'تنظيم الفعاليات الرياضية',
    af5_desc: 'الإشراف على المسابقات وإدارة الأنشطة',
    cnt1: 'سنة خبرة',
    cnt2: 'دولة معتمدة',
    cnt3: 'فروع ووكلاء',
    cnt4: 'عضويات دولية',

    // Services
    srv_tag: 'خدماتنا',
    srv_title: 'خدمات دولية من شركة يمنية',
    srv_sub: 'نقدم أرقى الخدمات الدولية المعتمدة لعملائنا',
    label_popular: 'الأكثر طلباً',
    label_exclusive: 'خدمة حصرية',
    srv1_title: 'رخصة السواقة الدولية',
    srv1_desc: 'يمكنك القيام بقيادة سيارتك في أي مكان في العالم بترخيص دولي معتمد صادر عن FIA',
    from: 'تبدأ من',
    know_more: 'اعرف أكثر ←',
    srv2_title: 'دفتر المرور الجمركي',
    srv2_desc: 'للدخول عبر المنافذ الجمركية بسيارتك الخاصة بشكل قانوني ومعترف به دولياً',
    reg_fee: 'رسوم التسجيل',
    srv3_title: 'وثائق التأمين',
    srv3_desc: 'للسيارات القادمة إلى الجمهورية اليمنية عبر المنافذ الجمركية',
    contact_price: 'تواصل للاستفسار',
    contact_us_link: 'تواصل معنا ←',

    // Partners
    cl_tag: 'شركاؤنا',
    cl_title: 'شركاء عالميون',
    cl_desc: 'يتميز النادي اليمني بعضوية كافة الاتحادات العالمية، وصار يمثل كافة الأندية الدولية في اليمن',
    fia_name: 'الاتحاد الدولي للسيارات',
    ait_name: 'الاتحاد الدولي للسياحة',
    arso_name: 'المنظمة العربية للسلامة المرورية',
    iru_name: 'الاتحاد الدولي للنقل البري',

    // Book
    book_tag: 'خدمة حصرية',
    book_title: 'دفتر المرور الجمركي',
    book_p1: 'دفتر المرور الجمركي (التريبتيك أو "تربتك") هو مستند جمركي دولي يستخدم من قبل السائحين الراغبين في استيراد مؤقت لسيارتهم إلى دولة أجنبية، دون دفع رسوم جمركية.',
    book_p2: 'يعد النادي اليمني للسياحة والسيارات الجهة الوحيدة المخولة بإصدار هذا الدفتر في اليمن، بموجب عضويته في FIA وAIT واتفاقيات الأمم المتحدة للجمارك 1954 و1956 ثم اتفاقية إسطنبول 1990.',
    req_title: 'متطلبات الحصول',
    book_r1: 'صورة من ملكية السيارة',
    book_r2: 'صورة من البيان الجمركي',
    book_r3: 'ضمانة تجارية سارية معمدة من الغرفة التجارية والمحكمة التجارية',
    fees: 'الرسوم',
    deposit: 'ضمان مالي (قابل للاسترداد)',
    book_vt: 'دفتر المرور الجمركي',
    book_f1: 'منذ عام 1911',
    book_f2: 'معترف به دولياً',
    book_f3: 'الوحيد المعتمد في اليمن',

    // License
    lic_tag: 'الأكثر طلباً',
    lic_title: 'رخص السواقة الدولية',
    lic_p1: 'رخصة القيادة الدولية هي وثيقة رسمية تتيح لحاملها قيادة السيارة في أكثر من 150 دولة حول العالم، وتُترجم بيانات رخصتك المحلية إلى أكثر من 12 لغة عالمية.',
    lic_p2: 'تصدر وفق اتفاقيتي المرور على الطرق لعامي 1949 و1968، وتُصدر للمقيمين في اليمن سواء أكانوا يمنيين أم غير يمنيين.',
    lic_r1: 'صورة من رخصة السواقة المحلية',
    lic_r2: 'صورة من جواز السفر',
    lic_r3: 'صورة شخصية رسمية بيضاء 4×6',
    yemeni_fee: 'لليمنيين',
    non_yemeni_fee: 'لغير اليمنيين',
    lic_vt: 'رخصة السواقة الدولية',
    lic_f1: 'متعددة اللغات',
    lic_f2: '+150 دولة',
    lic_f3: 'معتمدة FIA',

    // Branches
    br_tag: 'فروعنا',
    br_title: 'فروعنا ووكلاؤنا',
    br_sub: 'تسعدنا خدمتكم في فروعنا حول العالم',
    br_hq: 'المركز الرئيسي',
    br_branch: 'فرع',
    br_agent: 'وكيل',
    br1_city: 'صنعاء',
    br1_addr: 'شارع الزبيري قبل جولة عصر جوار يمن موبايل',
    br2_city: 'عدن',
    br2_addr: 'جولة السفينة، بداية شارع التسعين',
    br3_city: 'مصر · كاستيل للتجارة',
    br3_addr: 'وكيل بيع رخصة السواقة الدولية',
    br4_city: 'مصر · سيزنال جلوبال',
    br4_addr: 'وكيل بيع رخصة السواقة الدولية',
    br5_city: 'ماليزيا · سيزنال جلوبال',
    br5_addr: 'وكيل بيع رخصة السواقة الدولية',
    br6_city: 'ماليزيا · مجموعة الشيباني',
    br6_addr: 'وكيل بيع رخصة السواقة الدولية',
    br7_city: 'تركيا · إسطنبول',
    br7_addr: 'محمد العلفي — وكيل رخصة السواقة الدولية',
    br8_city: 'إثيوبيا · أديس أبابا',
    br8_addr: 'عماد — وكيل رخصة السواقة الدولية',
    br9_city: 'اليونان · أثينا',
    br9_addr: 'وكيل بيع رخصة السواقة الدولية',

    // News
    news_tag: 'أخبارنا',
    news_title: 'آخر الأخبار',
    news_sub: 'آخر أخبار النادي اليمني للسياحة والسيارات',
    news_cat: 'أخبار النادي',
    n1_date: 'منذ سنتين',
    n1_title: 'الشيباني يقوم بزيارة خاصة للجمعية العمانية للسيارات',
    n2_date: 'منذ 3 سنوات',
    n2_title: 'تكريم الإدارة العليا وموظفي القطاع التجاري',
    n3_date: 'منذ 3 سنوات',
    n3_title: 'حصول النادي اليمني للسياحة والسيارات على درع التميز',
    read_more: 'اقرأ المزيد ←',
    gallery_title: 'معرض صور النادي',
    all_news: 'عرض جميع الأخبار ←',

    // CTA
    cta_title: 'هل تحتاج مساعدة؟',
    cta_desc: 'إذا كان لديك أي استفسار أو اقتراح حول أي خدمة من خدماتنا، يمكنك التواصل معنا في أي وقت.',
    cta_call: 'اتصل بنا الآن',
    cta_mail: 'راسلنا عبر البريد',

    // Contact
    ct_tag: 'تواصل معنا',
    ct_title: 'يمكنك التواصل معنا',
    ct_sub: 'عبر زيارة أقرب فرع إليك أو عبر التالي',
    ct_hours_h: 'ساعات الدوام',
    ct_hours: 'السبت–الأربعاء: 8:00ص–8:00م<br>الخميس: 8:00ص–2:00م<br>الجمعة: مغلق',
    ct_addr_h: 'العنوان',
    ct_addr: 'صنعاء، شارع الزبيري قبل جولة عصر جوار يمن موبايل',
    ct_phone_h: 'رقم الهاتف',
    ct_email_h: 'البريد الإلكتروني',

    // Footer
    footer_name: 'النادي اليمني للسياحة والسيارات',
    footer_about: 'شركة خدمية خاصة، إحدى شركات مجموعة العالمية، متخصصة في تقديم الخدمات الدولية للسيارات والسياحة.',
    f_links: 'روابط مفيدة',
    f_services: 'خدماتنا',
    f_contact: 'تواصل معنا',
    f_one_of: 'إحدى شركات',
    f_rights: 'جميع الحقوق محفوظة.',
    f_dev: 'تم التطوير بواسطة',
  },

  en: {
    // Logo
    logo_name: 'Yemen Club',

    // Nav
    nav_home: 'Home',
    nav_about: 'About Us',
    nav_services: 'Services',
    nav_book: 'Carnet',
    nav_license: 'Int\'l Licenses',
    nav_branches: 'Branches',
    nav_news: 'News',
    nav_contact: 'Contact',

    // Hero
    hero_badge: 'A member of Universal Group companies',
    hero_title_1: 'Yemen Club for',
    hero_title_2: 'Touring & Automobile',
    hero_desc: 'Member of FIA and AIT — Providing internationally certified services since 1990',
    hero_btn1: 'Carnet de Passages',
    hero_btn2: "Int'l Driving License",
    stat_since: 'Founded',
    stat_countries: 'Countries',
    stat_unions: 'Int\'l Unions',
    stat_branches: 'Branches & Agents',
    hvc_title: 'Internationally Certified',
    hvc_sub: 'FIA · AIT · ARSO · IRU',

    // About
    about_tag: 'About Us',
    about_title: 'Yemen Club for Touring & Automobile',
    about_sub: 'A specialized private service company with major international union memberships',
    about_lead: 'As a member of FIA, AIT, and ARSO, Yemen Club exclusively provides multiple internationally recognized services within Yemen.',
    about_member: 'Certified Member',
    af1_title: 'International Driving Licenses',
    af1_desc: 'Recognized in countries worldwide',
    af2_title: 'Carnet de Passages "Triptyque"',
    af2_desc: 'Travel across borders with your own vehicle',
    af3_title: 'International Club Representation',
    af3_desc: 'Official representative of international clubs in Yemen',
    af4_title: 'Vehicle Insurance',
    af4_desc: 'For vehicles entering the Republic of Yemen',
    af5_title: 'Sports Event Organization',
    af5_desc: 'Supervising competitions and managing motorsport activities',
    cnt1: 'Years Experience',
    cnt2: 'Certified Countries',
    cnt3: 'Branches & Agents',
    cnt4: 'Int\'l Memberships',

    // Services
    srv_tag: 'Our Services',
    srv_title: 'International Services from a Yemeni Company',
    srv_sub: 'We offer the finest internationally certified services for our clients',
    label_popular: 'Most Popular',
    label_exclusive: 'Exclusive Service',
    srv1_title: 'International Driving License',
    srv1_desc: 'Drive your vehicle anywhere in the world with an FIA-certified international permit',
    from: 'Starting from',
    know_more: 'Learn More →',
    srv2_title: 'Carnet de Passages',
    srv2_desc: 'Cross international customs borders legally with your own vehicle',
    reg_fee: 'Registration Fee',
    srv3_title: 'Insurance Documents',
    srv3_desc: 'For vehicles entering the Republic of Yemen through customs ports',
    contact_price: 'Contact for pricing',
    contact_us_link: 'Contact Us →',

    // Partners
    cl_tag: 'Our Partners',
    cl_title: 'Global Partners',
    cl_desc: 'Yemen Club holds membership in all major international federations and represents international clubs in Yemen',
    fia_name: 'Int\'l Automobile Federation',
    ait_name: 'Int\'l Touring Alliance',
    arso_name: 'Arab Road Safety Organization',
    iru_name: 'Int\'l Road Transport Union',

    // Book
    book_tag: 'Exclusive Service',
    book_title: 'Carnet de Passages en Douane',
    book_p1: 'The Carnet de Passages en Douane (CPD/Triptyque) is an international customs document used by tourists wishing to temporarily import their vehicle into a foreign country without paying customs duties.',
    book_p2: 'Yemen Club for Touring & Automobile is the sole authorized issuer of this document in Yemen, by virtue of its FIA and AIT membership and the UN Customs Conventions of 1954, 1956, and the Istanbul Convention 1990.',
    req_title: 'Requirements',
    book_r1: 'Copy of vehicle ownership/registration',
    book_r2: 'Copy of customs declaration',
    book_r3: 'Valid commercial guarantee certified by Chamber of Commerce & Commercial Court',
    fees: 'Fees',
    deposit: 'Financial Guarantee (Refundable)',
    book_vt: 'Carnet de Passages en Douane',
    book_f1: 'Since 1911',
    book_f2: 'Internationally Recognized',
    book_f3: 'Only Issuer in Yemen',

    // License
    lic_tag: 'Most Popular',
    lic_title: 'International Driving Licenses',
    lic_p1: 'The International Driving Permit (IDP) is an official document that allows you to drive in over 150 countries worldwide. Your local license data is translated into more than 12 languages.',
    lic_p2: 'Issued under the 1949 and 1968 Road Traffic Conventions. Available to all Yemen residents — Yemeni nationals and expatriates alike.',
    lic_r1: 'Copy of local driving license',
    lic_r2: 'Copy of passport',
    lic_r3: 'Official white-background photo 4×6',
    yemeni_fee: 'For Yemenis',
    non_yemeni_fee: 'For Non-Yemenis',
    lic_vt: 'International Driving Permit',
    lic_f1: 'Multilingual',
    lic_f2: '150+ Countries',
    lic_f3: 'FIA Certified',

    // Branches
    br_tag: 'Our Branches',
    br_title: 'Branches & Agents',
    br_sub: 'We are happy to serve you at our branches worldwide',
    br_hq: 'Headquarters',
    br_branch: 'Branch',
    br_agent: 'Agent',
    br1_city: "Sana'a",
    br1_addr: "Al-Zubairy St., before Asr Roundabout, next to Yemen Mobile",
    br2_city: 'Aden',
    br2_addr: "Al-Safina Roundabout, beginning of 90th Street",
    br3_city: 'Egypt · Castle Trading',
    br3_addr: 'International Driving License Sales Agent',
    br4_city: 'Egypt · Seasonal Global',
    br4_addr: 'International Driving License Sales Agent',
    br5_city: 'Malaysia · Seasonal Global',
    br5_addr: 'International Driving License Sales Agent',
    br6_city: 'Malaysia · Al-Shaibani Group',
    br6_addr: 'International Driving License Sales Agent',
    br7_city: 'Turkey · Istanbul',
    br7_addr: 'Mohammed Al-Alafi — License Sales Agent',
    br8_city: 'Ethiopia · Addis Ababa',
    br8_addr: 'Emad — License Sales Agent',
    br9_city: 'Greece · Athens',
    br9_addr: 'International Driving License Sales Agent',

    // News
    news_tag: 'Our News',
    news_title: 'Latest News',
    news_sub: 'Latest news from Yemen Club for Touring & Automobile',
    news_cat: 'Club News',
    n1_date: '2 years ago',
    n1_title: 'Al-Shaibani pays special visit to Oman Automobile Club',
    n2_date: '3 years ago',
    n2_title: 'Honoring senior management and commercial sector employees',
    n3_date: '3 years ago',
    n3_title: 'Yemen Club for Touring & Automobile receives Shield of Excellence',
    read_more: 'Read More →',
    gallery_title: 'Club Photo Gallery',
    all_news: 'View All News →',

    // CTA
    cta_title: 'Need Help?',
    cta_desc: 'If you have any inquiry or suggestion about any of our services, feel free to contact us at any time.',
    cta_call: 'Call Us Now',
    cta_mail: 'Email Us',

    // Contact
    ct_tag: 'Contact Us',
    ct_title: 'Get in Touch',
    ct_sub: 'Visit your nearest branch or reach us through the following',
    ct_hours_h: 'Working Hours',
    ct_hours: 'Sat–Wed: 8:00AM–8:00PM<br>Thu: 8:00AM–2:00PM<br>Fri: Closed',
    ct_addr_h: 'Address',
    ct_addr: "Sana'a, Al-Zubairy St., before Asr Roundabout, next to Yemen Mobile",
    ct_phone_h: 'Phone Number',
    ct_email_h: 'Email Address',

    // Footer
    footer_name: 'Yemen Club for Touring & Automobile',
    footer_about: 'A private service company, one of Universal Group companies, specialized in international automobile and tourism services.',
    f_links: 'Quick Links',
    f_services: 'Our Services',
    f_contact: 'Contact Us',
    f_one_of: 'A member of',
    f_rights: 'All rights reserved.',
    f_dev: 'Developed by',
  }
};

let currentLang = localStorage.getItem('ycta_lang') || 'ar';

function applyTranslations(lang) {
  const data = translations[lang];
  document.querySelectorAll('[data-translate]').forEach(el => {
    const key = el.getAttribute('data-translate');
    if (data[key] !== undefined) {
      // Use innerHTML for elements that may contain HTML (like <br>)
      el.innerHTML = data[key];
    }
  });

  // Update html direction and lang
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.body.style.direction = lang === 'ar' ? 'rtl' : 'ltr';

  // Update lang button label
  const btn = document.getElementById('langLabel');
  if (btn) btn.textContent = lang === 'ar' ? 'EN' : 'AR';

  // Store preference
  localStorage.setItem('ycta_lang', lang);
  currentLang = lang;
}

function toggleLanguage() {
  const newLang = currentLang === 'ar' ? 'en' : 'ar';
  applyTranslations(newLang);
}

// Apply saved language on load
document.addEventListener('DOMContentLoaded', () => {
  applyTranslations(currentLang);
});
