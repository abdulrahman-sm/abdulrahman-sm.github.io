/* =========================================================
   Abdulrahman Samir Mahyoub — Main Interactive Engine
   ========================================================= */

(function () {
  const store = window.PortfolioStore;
  let data = store.loadData();
  let lang = localStorage.getItem('asm_portfolio_lang') || (data.meta && data.meta.defaultLang) || 'ar';
  let currentProjectFilter = 'all';
  let currentSkillFilter = 'all';
  let typingTimer = null;

  const I18N = {
    ar: {
      nav_home: 'الرئيسية',
      nav_showcase: 'الشعارات',
      nav_projects: 'أعمالي',
      nav_about: 'نبذة عني',
      nav_skills: 'المهارات',
      nav_timeline: 'المسار',
      nav_certs: 'الشهادات',
      nav_contact: 'تواصل',
      btn_cv_short: 'CV',
      hero_greeting: 'مرحباً، أنا',
      hero_btn_work: 'استكشف أعمالي',
      hero_btn_cv: 'تحميل السيرة الذاتية',
      chip_web_title: 'مواقع ويب',
      chip_app_title: 'تطبيقات جوال',
      chip_it_title: 'نظم معلومات',
      scroll_down: 'تصفح للأسفل',
      dock_eyebrow: 'وصول فوري للمشاريع',
      dock_title: 'معرض الشعارات التفاعلي',
      dock_sub: 'اضغط مباشرة على أي شعار موقع أو تطبيق لفتحه أو استعراض تفاصيله',
      dock_open: 'افتح المشروع',
      dock_details: 'استعراض التطبيق',
      projects_eyebrow: 'أبرز الإنجازات',
      projects_title: 'المشاريع والأعمال المنجزة',
      projects_sub: 'مشاريع حقيقية تم تصميمها وتطويرها بالكامل — اضغط على شعار أي مشروع أو زر الفتح لتجربته مباشرة',
      filter_all: 'الكل',
      filter_web: 'مواقع ويب',
      filter_app: 'تطبيقات جوال',
      filter_ecom: 'متاجر إلكترونية',
      cat_web: 'موقع ويب',
      cat_app: 'تطبيق جوال',
      cat_ecommerce: 'متجر إلكتروني',
      btn_details: 'التفاصيل',
      btn_open_site: 'افتح الموقع',
      about_eyebrow: 'من أنا',
      about_title: 'نبذة تقنية واحترافية',
      why_me_title: 'لماذا يعمل معي العملاء؟',
      pillar1_t: 'واجهات سريعة ولافتة للنظر',
      pillar1_d: 'حركات استعراضية ناعمة وتصميم متجاوب يظهر بفخامة على الجوال والكمبيوتر.',
      pillar2_t: 'لوحات تحكم مرنة بالكامل',
      pillar2_d: 'يمكنك تعديل المحتوى وإضافة المشاريع والشهادات والروابط بنفسك في ثوانٍ.',
      pillar3_t: 'هندسة نظم وموثوقية عالية',
      pillar3_d: 'خلفية أكاديمية في نظم المعلومات وتقنية الحاسوب تضمن حلاً منظماً وقابلاً للتوسع.',
      info_edu: 'الجامعة والمؤهل',
      info_edu_val: 'جامعة الملكة أروى · نظم معلومات (2022–2026)',
      info_loc: 'الموقع',
      info_exp: 'سنوات الخبرة',
      info_exp_unit: 'سنة خبرة عملية',
      info_status: 'الحالة',
      skills_eyebrow: 'القدرات التقنية',
      skills_title: 'المهارات والتقنيات',
      skills_sub: 'أدوات ولغات أعتمد عليها لبناء حلول ويب وجوال متكاملة وقوية',
      skill_web: 'ويب',
      skill_mobile: 'تطبيقات جوال',
      skill_backend: 'بيانات وخوادم',
      skill_design: 'تصميم UI/UX ومهارات',
      skill_tools: 'أدوات ولغات',
      timeline_eyebrow: 'الرحلة المهنية والأكاديمية',
      timeline_title: 'الخبرات والتعليم',
      type_experience: 'خبرة عملية',
      type_education: 'مؤهل أكاديمي',
      certs_eyebrow: 'الاعتمادات والدورات',
      certs_title: 'الشهادات والإنجازات',
      certs_sub: 'الدورات التدريبية والشهادات التخصصية المعتمدة',
      empty_certs_t: 'مساحة مخصصة للشهادات والدورات',
      empty_certs_d: 'سيتم إضافة الشهادات والاعتمادات وصورها مباشرة عبر لوحة الإدارة المخفية.',
      cert_verify: 'عرض الشهادة',
      contact_eyebrow: 'هل لديك مشروع أو فكرة؟',
      contact_title: 'لنتحدث ونبني شيئاً استثنائياً',
      contact_sub: 'راسلني مباشرة عبر واتساب أو البريد الإلكتروني، وأرد عليك في أسرع وقت',
      contact_wa: 'واتساب مباشر',
      contact_phone: 'اتصال هاتفي',
      contact_email: 'البريد الإلكتروني (اضغط للنسخ)',
      contact_github: 'حسابي على GitHub',
      contact_instagram: 'حسابي على إنستغرام',
      contact_loc: 'الموقع',
      form_title: 'أرسل رسالة سريعة',
      form_name: 'الاسم',
      form_name_ph: 'اسمك الكامل',
      form_subject: 'نوع المشروع',
      form_subject_ph: 'موقع شركة / متجر / تطبيق جوال...',
      form_msg: 'التفاصيل',
      form_msg_ph: 'اكتب فكرة مشروعك أو استفسارك باختصار...',
      form_send_wa: 'إرسال عبر واتساب',
      form_send_email: 'إرسال بالإيميل',
      footer_rights: 'جميع الحقوق محفوظة',
      modal_features: 'أبرز المميزات والإنجازات',
      cv_preview_title: 'معاينة السيرة الذاتية',
      cv_print_btn: 'طباعة / حفظ PDF',
      cv_summary: 'نبذة مهنية',
      cv_projects: 'أبرز المشاريع',
      cv_skills: 'المهارات التقنية',
      cv_timeline: 'الخبرات والتعليم',
      copied_email: 'تم نسخ البريد الإلكتروني!',
      admin_opening: 'جاري فتح لوحة الإدارة...'
    },
    en: {
      nav_home: 'Home',
      nav_showcase: 'Logos',
      nav_projects: 'Projects',
      nav_about: 'About',
      nav_skills: 'Skills',
      nav_timeline: 'Journey',
      nav_certs: 'Certificates',
      nav_contact: 'Contact',
      btn_cv_short: 'CV',
      hero_greeting: "Hello, I'm",
      hero_btn_work: 'Explore My Work',
      hero_btn_cv: 'Download CV',
      chip_web_title: 'Websites',
      chip_app_title: 'Mobile Apps',
      chip_it_title: 'Info Systems',
      scroll_down: 'Scroll down',
      dock_eyebrow: 'Instant Project Launch',
      dock_title: 'Interactive Logo Showcase',
      dock_sub: 'Click any website or app logo below to launch it directly or explore its details',
      dock_open: 'Launch Site',
      dock_details: 'Inspect App',
      projects_eyebrow: 'Selected Achievements',
      projects_title: 'Featured Projects',
      projects_sub: 'Real-world projects built end-to-end — click a project logo or action button to experience it live',
      filter_all: 'All',
      filter_web: 'Websites',
      filter_app: 'Mobile Apps',
      filter_ecom: 'E-Commerce',
      cat_web: 'Website',
      cat_app: 'Mobile App',
      cat_ecommerce: 'E-Commerce',
      btn_details: 'Details',
      btn_open_site: 'Open Site',
      about_eyebrow: 'Who I Am',
      about_title: 'Technical Profile',
      why_me_title: 'Why Work With Me?',
      pillar1_t: 'Fast, Eye-Catching Interfaces',
      pillar1_d: 'Smooth showcase motion and crisp responsiveness across mobile and desktop.',
      pillar2_t: 'Flexible Admin Dashboards',
      pillar2_d: 'Edit copy, add projects, certificates, and links yourself in seconds.',
      pillar3_t: 'Systems-Driven Reliability',
      pillar3_d: 'Backed by an IT & Information Systems degree for clean, scalable architecture.',
      info_edu: 'Education',
      info_edu_val: 'Queen Arwa Univ · Info Systems (2022–2026)',
      info_loc: 'Location',
      info_exp: 'Experience',
      info_exp_unit: 'Year Hands-On',
      info_status: 'Status',
      skills_eyebrow: 'Technical Stack',
      skills_title: 'Skills & Technologies',
      skills_sub: 'Core languages and platforms I rely on to ship polished web & mobile solutions',
      skill_web: 'Web',
      skill_mobile: 'Mobile',
      skill_backend: 'Backend & Data',
      skill_design: 'UI/UX & Soft Skills',
      skill_tools: 'Tools & Languages',
      timeline_eyebrow: 'Career & Academic Path',
      timeline_title: 'Experience & Education',
      type_experience: 'Experience',
      type_education: 'Education',
      certs_eyebrow: 'Credentials & Courses',
      certs_title: 'Certificates & Achievements',
      certs_sub: 'Verified courses and technical certifications',
      empty_certs_t: 'Certificates Showcase Ready',
      empty_certs_d: 'New certificates and badge images can be added anytime from the hidden admin panel.',
      cert_verify: 'View Certificate',
      contact_eyebrow: 'Have a project in mind?',
      contact_title: "Let's Build Something Remarkable",
      contact_sub: 'Reach out directly on WhatsApp or email and I will reply promptly',
      contact_wa: 'Direct WhatsApp',
      contact_phone: 'Phone Call',
      contact_email: 'Email (click to copy)',
      contact_github: 'GitHub Profile',
      contact_instagram: 'Instagram',
      contact_loc: 'Location',
      form_title: 'Send a Quick Message',
      form_name: 'Name',
      form_name_ph: 'Your full name',
      form_subject: 'Project Type',
      form_subject_ph: 'Company site / Store / Mobile app...',
      form_msg: 'Details',
      form_msg_ph: 'Briefly describe your idea or inquiry...',
      form_send_wa: 'Send via WhatsApp',
      form_send_email: 'Send via Email',
      footer_rights: 'All rights reserved',
      modal_features: 'Key Highlights & Features',
      cv_preview_title: 'CV Preview',
      cv_print_btn: 'Print / Save PDF',
      cv_summary: 'Summary',
      cv_projects: 'Key Projects',
      cv_skills: 'Skills',
      cv_timeline: 'Experience & Education',
      copied_email: 'Email copied to clipboard!',
      admin_opening: 'Opening admin panel...'
    }
  };

  function t(key) {
    return (I18N[lang] && I18N[lang][key]) || I18N.ar[key] || key;
  }

  function pick(obj, arKey, enKey) {
    return lang === 'en' ? (obj[enKey] || obj[arKey] || '') : (obj[arKey] || obj[enKey] || '');
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  /* ---------- Apply Language & Static Copy ---------- */
  function applyLanguage() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('asm_portfolio_lang', lang);

    const p = data.profile;
    document.title = lang === 'ar'
      ? `${p.nameAr} | مطور تطبيقات ومواقع`
      : `${p.nameEn} | Web & Mobile Developer`;

    document.getElementById('langLabel').textContent = lang === 'ar' ? 'EN' : 'AR';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (I18N[lang][key]) el.textContent = I18N[lang][key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (I18N[lang][key]) el.placeholder = I18N[lang][key];
    });

    renderAll();
    startTypingRoles();
  }

  /* ---------- Render Dynamic Sections ---------- */
  function renderAll() {
    const p = data.profile;
    const c = data.contact;

    // Header / Splash / Footer identity
    document.getElementById('splashMonogram').textContent = p.initials || 'AM';
    document.getElementById('splashName').textContent = pick(p, 'nameAr', 'nameEn');
    document.getElementById('navInitials').textContent = p.initials || 'AM';
    document.getElementById('footerInitials').textContent = p.initials || 'AM';
    document.getElementById('navBrandName').textContent = pick(p, 'brandAr', 'brandEn');
    document.getElementById('footerName').textContent = pick(p, 'nameAr', 'nameEn');
    document.getElementById('footerLocation').textContent = pick(c, 'locationAr', 'locationEn');
    document.getElementById('currentYear').textContent = new Date().getFullYear();

    // Hero
    document.getElementById('heroAvailability').textContent = pick(p, 'availabilityAr', 'availabilityEn');
    document.getElementById('heroName').textContent = pick(p, 'nameAr', 'nameEn');
    document.getElementById('heroSummary').textContent = pick(p, 'heroSummaryAr', 'heroSummaryEn');
    document.getElementById('heroLocation').textContent = pick(p, 'locationAr', 'locationEn');
    document.getElementById('heroEduBadge').textContent = lang === 'ar'
      ? 'جامعة الملكة أروى · 2022–2026'
      : 'Queen Arwa Univ · 2022–2026';

    const photoEl = document.getElementById('heroPhoto');
    if (p.photo) photoEl.src = p.photo;

    // WhatsApp FAB
    const waNum = (c.whatsapp || c.phone || '').replace(/[^\d]/g, '');
    const waText = encodeURIComponent(lang === 'ar'
      ? `مرحباً ${p.nameAr}، شاهدت موقعك الشخصي وأرغب بالتواصل معك بخصوص مشروع.`
      : `Hello ${p.nameEn}, I viewed your portfolio and would like to discuss a project.`);
    document.getElementById('waFab').href = `https://wa.me/${waNum}?text=${waText}`;

    renderSocials();
    renderLogoDock();
    renderStats();
    renderProjects();
    renderAbout();
    renderSkills();
    renderTimeline();
    renderCertificates();
    renderContactCards();
    initTiltAndSpotlight();
    observeReveals();
  }

  function socialSvg(key) {
    const map = {
      github: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.38-1.33-1.75-1.33-1.75-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5Z"/></svg>',
      linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>',
      instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
      twitter: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z"/></svg>',
      behance: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 7h-7V5h7v2Zm1.73 10c-.45 1.3-2.02 3-5.11 3-3.1 0-5.56-1.73-5.56-5.68 0-3.7 2.3-5.93 5.46-5.93 3.12 0 5 1.79 5.38 4.43.07.5.1 1.18.09 2.12h-8.04c.13 3.21 3.48 3.31 4.6 2.06H23.73Zm-7.68-4h4.97c-.11-1.55-1.14-2.22-2.43-2.22-1.41 0-2.34.77-2.54 2.22ZM6.47 20H0V5h6.95c5.48.08 5.58 5.44 2.72 6.91C13.13 13.17 13.25 20 6.47 20ZM3 11h3.58c2.51 0 2.91-3-.31-3H3v3Zm3.39 3H3v3.02h3.34c3.06 0 2.86-3.02.05-3.02Z"/></svg>',
      website: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z"/></svg>'
    };
    return map[key] || map.website;
  }

  function renderSocials() {
    const s = data.social || {};
    const labels = {
      github: 'GitHub',
      linkedin: 'LinkedIn',
      instagram: 'Instagram',
      twitter: 'X',
      behance: 'Behance',
      website: 'Website'
    };
    const activeKeys = Object.keys(s).filter((k) => s[k] && s[k].trim());
    const heroHtml = activeKeys
      .map((k) => `<a class="social-pill-btn" href="${escapeHtml(s[k])}" target="_blank" rel="noopener" aria-label="${labels[k] || k}">${socialSvg(k)}<span>${escapeHtml(labels[k] || k)}</span></a>`)
      .join('');
    const footerHtml = activeKeys
      .map((k) => `<a class="social-icon-btn" href="${escapeHtml(s[k])}" target="_blank" rel="noopener" aria-label="${k}" title="${labels[k] || k}">${socialSvg(k)}</a>`)
      .join('');
    document.getElementById('heroSocials').innerHTML = heroHtml;
    document.getElementById('footerSocials').innerHTML = footerHtml;
  }

  function renderLogoDock() {
    const dock = document.getElementById('logoDock');
    dock.innerHTML = data.projects.map((proj) => {
      const name = pick(proj, 'nameAr', 'nameEn');
      const hasUrl = Boolean(proj.url && proj.url.trim());
      const boxCls = proj.category === 'app' ? 'full' : (proj.logoPlate ? 'plate' : 'full');
      const hint = hasUrl ? t('dock_open') : t('dock_details');
      const attrs = hasUrl
        ? `href="${escapeHtml(proj.url)}" target="_blank" rel="noopener"`
        : `href="javascript:void(0)" data-open-project="${escapeHtml(proj.id)}"`;
      return `
        <a class="dock-item reveal visible" style="--accent:${escapeHtml(proj.accent || '#00e5ff')}" ${attrs}>
          <div class="dock-logo-box ${boxCls}">
            <img src="${escapeHtml(proj.logo || proj.cover || '')}" alt="${escapeHtml(name)}" />
          </div>
          <div class="dock-name">${escapeHtml(name)}</div>
          <div class="dock-hint">
            <span class="live-dot"></span>
            <span>${escapeHtml(hint)}</span>
          </div>
        </a>
      `;
    }).join('');

    dock.querySelectorAll('[data-open-project]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openProjectModal(el.getAttribute('data-open-project'));
      });
    });
  }

  function renderStats() {
    const p = data.profile;
    const st = data.stats || {};
    const items = [
      { target: data.projects.length, suffix: '+', label: pick(st, 'projectsLabelAr', 'projectsLabelEn') },
      { target: parseInt(p.experienceYears, 10) || 1, suffix: '+', label: pick(st, 'yearsLabelAr', 'yearsLabelEn') },
      { target: Math.max(data.skills.length, parseInt(st.techCount, 10) || 12), suffix: '+', label: pick(st, 'techLabelAr', 'techLabelEn') },
      { target: parseInt(st.satisfaction, 10) || 100, suffix: '%', label: pick(st, 'satisfactionLabelAr', 'satisfactionLabelEn') }
    ];

    document.getElementById('statsGrid').innerHTML = items.map((it) => `
      <div class="stat-card reveal visible">
        <div class="stat-num" data-count="${it.target}" data-suffix="${it.suffix}">0${it.suffix}</div>
        <div class="stat-label">${escapeHtml(it.label)}</div>
      </div>
    `).join('');

    animateCounters();
  }

  function animateCounters() {
    const els = document.querySelectorAll('[data-count]');
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-count'), 10) || 0;
        const suffix = el.getAttribute('data-suffix') || '';
        const start = performance.now();
        const dur = 1100;
        function step(now) {
          const prog = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - prog, 3);
          el.textContent = Math.round(eased * target) + suffix;
          if (prog < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        obs.unobserve(el);
      });
    }, { threshold: 0.35 });
    els.forEach((el) => io.observe(el));
  }

  function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    const filtered = currentProjectFilter === 'all'
      ? data.projects
      : data.projects.filter((p) => p.category === currentProjectFilter);

    grid.innerHTML = filtered.map((proj) => {
      const name = pick(proj, 'nameAr', 'nameEn');
      const desc = pick(proj, 'shortAr', 'shortEn');
      const catLabel = t('cat_' + proj.category);
      const hasUrl = Boolean(proj.url && proj.url.trim());
      const logoCls = proj.category === 'app' ? 'full' : (proj.logoPlate ? 'plate' : 'full');
      const coverHtml = proj.cover
        ? `<img class="project-cover-img" src="${escapeHtml(proj.cover)}" alt="${escapeHtml(name)}" />`
        : `<div class="project-cover-fallback"></div>`;
      const logoAction = hasUrl
        ? `href="${escapeHtml(proj.url)}" target="_blank" rel="noopener" title="${escapeHtml(t('btn_open_site'))}"`
        : `href="javascript:void(0)" data-modal-id="${escapeHtml(proj.id)}" title="${escapeHtml(t('btn_details'))}"`;

      return `
        <article class="project-card tilt-card reveal visible" style="--accent:${escapeHtml(proj.accent || '#00e5ff')}">
          <div class="project-media">
            ${coverHtml}
            <div class="project-media-overlay"></div>
            <span class="project-cat-badge">${escapeHtml(catLabel)}</span>
            <span class="project-year-badge">${escapeHtml(proj.year || '2026')}</span>
            <a class="project-logo-link ${logoCls}" ${logoAction}>
              <img src="${escapeHtml(proj.logo || proj.cover || '')}" alt="${escapeHtml(name)} logo" />
            </a>
          </div>
          <div class="project-body">
            <h3 class="project-title">${escapeHtml(name)}</h3>
            <p class="project-desc">${escapeHtml(desc)}</p>
            <div class="tech-tags">
              ${(proj.tech || []).slice(0, 5).map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`).join('')}
            </div>
            <div class="project-actions">
              ${hasUrl
                ? `<a class="btn btn-primary" href="${escapeHtml(proj.url)}" target="_blank" rel="noopener">${escapeHtml(pick(proj, 'urlLabelAr', 'urlLabelEn') || t('btn_open_site'))}</a>`
                : `<button class="btn btn-primary" type="button" data-modal-id="${escapeHtml(proj.id)}">${escapeHtml(pick(proj, 'urlLabelAr', 'urlLabelEn') || t('btn_details'))}</button>`}
              <button class="btn btn-glass" type="button" data-modal-id="${escapeHtml(proj.id)}">${escapeHtml(t('btn_details'))}</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    grid.querySelectorAll('[data-modal-id]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openProjectModal(el.getAttribute('data-modal-id'));
      });
    });

    initTiltAndSpotlight();
  }

  function openProjectModal(id) {
    const proj = data.projects.find((p) => p.id === id);
    if (!proj) return;
    const name = pick(proj, 'nameAr', 'nameEn');
    const desc = pick(proj, 'shortAr', 'shortEn');
    const features = lang === 'en' ? (proj.featuresEn || proj.featuresAr || []) : (proj.featuresAr || proj.featuresEn || []);
    const logoCls = proj.category === 'app' ? 'full' : (proj.logoPlate ? 'plate' : 'full');
    const hasUrl = Boolean(proj.url && proj.url.trim());

    document.getElementById('projectModalBody').innerHTML = `
      <div class="pm-header">
        <div class="pm-logo ${logoCls}">
          <img src="${escapeHtml(proj.logo || proj.cover || '')}" alt="${escapeHtml(name)}" />
        </div>
        <div>
          <div class="pm-sub">${escapeHtml(t('cat_' + proj.category))} · ${escapeHtml(proj.year || '2026')}</div>
          <h2>${escapeHtml(name)}</h2>
        </div>
      </div>
      <p class="pm-desc">${escapeHtml(desc)}</p>
      <div class="tech-tags" style="margin-bottom:20px;">
        ${(proj.tech || []).map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`).join('')}
      </div>
      ${features.length ? `
        <h4 style="margin-bottom:10px;color:#dbeafe;">${escapeHtml(t('modal_features'))}</h4>
        <ul class="pm-features">
          ${features.map((f) => `<li><span>✓</span><div>${escapeHtml(f)}</div></li>`).join('')}
        </ul>
      ` : ''}
      ${hasUrl ? `<a class="btn btn-primary" style="width:100%" href="${escapeHtml(proj.url)}" target="_blank" rel="noopener">${escapeHtml(t('btn_open_site'))}</a>` : ''}
    `;
    openModal('projectModal');
  }

  function renderAbout() {
    const p = data.profile;
    document.getElementById('aboutText').textContent = pick(p, 'aboutAr', 'aboutEn');
    const tiles = [
      { label: t('info_edu'), val: t('info_edu_val') },
      { label: t('info_loc'), val: pick(p, 'locationAr', 'locationEn') },
      { label: t('info_exp'), val: `${p.experienceYears || 1} ${t('info_exp_unit')}` },
      { label: t('info_status'), val: pick(p, 'availabilityAr', 'availabilityEn') }
    ];
    document.getElementById('aboutInfoGrid').innerHTML = tiles.map((item) => `
      <div class="info-tile">
        <small>${escapeHtml(item.label)}</small>
        <strong>${escapeHtml(item.val)}</strong>
      </div>
    `).join('');
  }

  function renderSkills() {
    const grid = document.getElementById('skillsGrid');
    const list = currentSkillFilter === 'all'
      ? data.skills
      : data.skills.filter((s) => s.category === currentSkillFilter);

    grid.innerHTML = list.map((sk) => `
      <div class="skill-card reveal visible">
        <div class="skill-top">
          <span class="skill-name">${escapeHtml(pick(sk, 'nameAr', 'nameEn'))}</span>
          <span class="skill-pct">${Number(sk.level) || 80}%</span>
        </div>
        <div class="skill-bar">
          <div class="skill-fill" data-level="${Math.min(100, Math.max(10, Number(sk.level) || 80))}"></div>
        </div>
      </div>
    `).join('');

    requestAnimationFrame(() => {
      document.querySelectorAll('.skill-fill').forEach((bar) => {
        bar.style.width = bar.getAttribute('data-level') + '%';
      });
    });
  }

  function renderTimeline() {
    const el = document.getElementById('timelineList');
    el.innerHTML = data.timeline.map((item) => `
      <div class="timeline-item reveal visible">
        <span class="timeline-node ${escapeHtml(item.type)}"></span>
        <div class="timeline-meta">
          <span class="timeline-period">${escapeHtml(pick(item, 'periodAr', 'periodEn'))}</span>
          <span class="timeline-type">${escapeHtml(item.type === 'education' ? t('type_education') : t('type_experience'))}</span>
        </div>
        <h3>${escapeHtml(pick(item, 'titleAr', 'titleEn'))}</h3>
        <div class="timeline-org">${escapeHtml(pick(item, 'orgAr', 'orgEn'))}</div>
        <p>${escapeHtml(pick(item, 'descAr', 'descEn'))}</p>
      </div>
    `).join('');
  }

  function renderCertificates() {
    const wrap = document.getElementById('certificatesContainer');
    const certs = data.certificates || [];
    if (!certs.length) {
      wrap.innerHTML = `
        <div class="empty-certs reveal visible">
          <div class="empty-ico">🏆</div>
          <h3>${escapeHtml(t('empty_certs_t'))}</h3>
          <p>${escapeHtml(t('empty_certs_d'))}</p>
        </div>
      `;
      return;
    }

    wrap.innerHTML = `<div class="certs-grid">${certs.map((c) => `
      <article class="cert-card reveal visible">
        <div class="cert-thumb" data-cert-id="${escapeHtml(c.id)}">
          ${c.image
            ? `<img src="${escapeHtml(c.image)}" alt="${escapeHtml(pick(c, 'titleAr', 'titleEn'))}" />`
            : `<span class="cert-placeholder-icon">🎓</span>`}
        </div>
        <div class="cert-body">
          <span class="cert-date">${escapeHtml(c.date || '')}</span>
          <h3>${escapeHtml(pick(c, 'titleAr', 'titleEn'))}</h3>
          <div class="cert-issuer">${escapeHtml(pick(c, 'issuerAr', 'issuerEn'))}</div>
          ${c.link
            ? `<a class="btn btn-glass btn-sm" href="${escapeHtml(c.link)}" target="_blank" rel="noopener">${escapeHtml(t('cert_verify'))}</a>`
            : `<button class="btn btn-glass btn-sm" type="button" data-cert-id="${escapeHtml(c.id)}">${escapeHtml(t('cert_verify'))}</button>`}
        </div>
      </article>
    `).join('')}</div>`;

    wrap.querySelectorAll('[data-cert-id]').forEach((el) => {
      el.addEventListener('click', () => {
        const cert = certs.find((x) => x.id === el.getAttribute('data-cert-id'));
        if (!cert) return;
        document.getElementById('certModalBody').innerHTML = `
          ${cert.image ? `<img src="${escapeHtml(cert.image)}" alt="" style="width:100%;border-radius:16px;margin-bottom:16px;" />` : ''}
          <h3 style="margin-bottom:4px;">${escapeHtml(pick(cert, 'titleAr', 'titleEn'))}</h3>
          <p style="color:var(--cyan);font-weight:700;margin-bottom:8px;">${escapeHtml(pick(cert, 'issuerAr', 'issuerEn'))} · ${escapeHtml(cert.date || '')}</p>
          ${cert.link ? `<a class="btn btn-primary btn-sm" href="${escapeHtml(cert.link)}" target="_blank" rel="noopener">${escapeHtml(t('cert_verify'))}</a>` : ''}
        `;
        openModal('certModal');
      });
    });
  }

  function renderContactCards() {
    const c = data.contact;
    const waNum = (c.whatsapp || c.phone || '').replace(/[^\d]/g, '');
    document.getElementById('contactCards').innerHTML = `
      <a class="contact-card" href="https://wa.me/${waNum}" target="_blank" rel="noopener">
        <span class="contact-ico wa">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .11 5.36.11 11.95c0 2.1.55 4.16 1.6 5.97L0 24l6.26-1.64a11.9 11.9 0 0 0 5.79 1.48h.01c6.59 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.48-8.41Z"/></svg>
        </span>
        <div>
          <small>${escapeHtml(t('contact_wa'))}</small>
          <strong>+967 ${escapeHtml(c.phone)}</strong>
        </div>
      </a>
      <a class="contact-card" href="tel:+967${escapeHtml(c.phone)}">
        <span class="contact-ico">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.37 1.9.72 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.35 1.85.6 2.81.72A2 2 0 0 1 22 16.92Z"/></svg>
        </span>
        <div>
          <small>${escapeHtml(t('contact_phone'))}</small>
          <strong>${escapeHtml(c.phone)}</strong>
        </div>
      </a>
      <div class="contact-card" id="copyEmailCard">
        <span class="contact-ico">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7-10 6L2 7"/></svg>
        </span>
        <div>
          <small>${escapeHtml(t('contact_email'))}</small>
          <strong>${escapeHtml(c.email)}</strong>
        </div>
      </div>
      ${(data.social && data.social.github && data.social.github.trim()) ? `
      <a class="contact-card" href="${escapeHtml(data.social.github)}" target="_blank" rel="noopener">
        <span class="contact-ico">
          ${socialSvg('github')}
        </span>
        <div>
          <small>${escapeHtml(t('contact_github'))}</small>
          <strong>${escapeHtml(data.social.github.replace(/^https?:\/\//, ''))}</strong>
        </div>
      </a>` : ''}
      ${(data.social && data.social.instagram && data.social.instagram.trim()) ? `
      <a class="contact-card" href="${escapeHtml(data.social.instagram)}" target="_blank" rel="noopener">
        <span class="contact-ico">
          ${socialSvg('instagram')}
        </span>
        <div>
          <small>${escapeHtml(t('contact_instagram'))}</small>
          <strong>${escapeHtml(data.social.instagram.replace(/^https?:\/\/(www\.)?/, ''))}</strong>
        </div>
      </a>` : ''}
      <div class="contact-card">
        <span class="contact-ico">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z"/><circle cx="12" cy="11" r="2.2"/></svg>
        </span>
        <div>
          <small>${escapeHtml(t('contact_loc'))}</small>
          <strong style="direction:inherit">${escapeHtml(pick(c, 'locationAr', 'locationEn'))}</strong>
        </div>
      </div>
    `;

    document.getElementById('copyEmailCard').addEventListener('click', () => {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(c.email).then(() => showToast(t('copied_email'))).catch(() => {});
      }
    });
  }

  /* ---------- CV Download / Printable Preview ---------- */
  function handleCvAction() {
    const cv = data.cv || {};
    if (cv.fileData) {
      const a = document.createElement('a');
      a.href = cv.fileData;
      a.download = cv.fileName || 'Abdulrahman-Samir-CV.pdf';
      a.click();
      return;
    }
    if (cv.externalUrl && cv.externalUrl.trim()) {
      window.open(cv.externalUrl, '_blank', 'noopener');
      return;
    }
    renderPrintableCv();
    openModal('cvModal');
  }

  function renderPrintableCv() {
    const p = data.profile;
    const c = data.contact;
    document.getElementById('cvSheet').innerHTML = `
      <div class="cv-top">
        <img class="cv-photo" src="${escapeHtml(p.photo)}" alt="${escapeHtml(pick(p, 'nameAr', 'nameEn'))}" />
        <div>
          <h1>${escapeHtml(pick(p, 'nameAr', 'nameEn'))}</h1>
          <div class="cv-role">${escapeHtml(pick(p, 'titleAr', 'titleEn'))}</div>
          <div class="cv-contact-line">
            <span>📞 ${escapeHtml(c.phone)}</span>
            <span>✉️ ${escapeHtml(c.email)}</span>
            <span>📍 ${escapeHtml(pick(c, 'locationAr', 'locationEn'))}</span>
          </div>
        </div>
      </div>
      <div class="cv-block">
        <h2>${escapeHtml(t('cv_summary'))}</h2>
        <p>${escapeHtml(pick(p, 'aboutAr', 'aboutEn'))}</p>
      </div>
      <div class="cv-block">
        <h2>${escapeHtml(t('cv_timeline'))}</h2>
        ${data.timeline.map((item) => `
          <div class="cv-list-item">
            <strong>${escapeHtml(pick(item, 'titleAr', 'titleEn'))}</strong>
            <small>${escapeHtml(pick(item, 'periodAr', 'periodEn'))}</small>
            <div>${escapeHtml(pick(item, 'orgAr', 'orgEn'))} — ${escapeHtml(pick(item, 'descAr', 'descEn'))}</div>
          </div>
        `).join('')}
      </div>
      <div class="cv-block">
        <h2>${escapeHtml(t('cv_projects'))}</h2>
        ${data.projects.map((pr) => `
          <div class="cv-list-item">
            <strong>${escapeHtml(pick(pr, 'nameAr', 'nameEn'))}</strong>
            <small>${escapeHtml(pr.year || '2026')}</small>
            <div>${escapeHtml(pick(pr, 'shortAr', 'shortEn'))}</div>
          </div>
        `).join('')}
      </div>
      <div class="cv-block">
        <h2>${escapeHtml(t('cv_skills'))}</h2>
        <div class="cv-chips">
          ${data.skills.map((s) => `<span class="cv-chip">${escapeHtml(pick(s, 'nameAr', 'nameEn'))}</span>`).join('')}
        </div>
      </div>
    `;
  }

  /* ---------- Typing Roles Effect ---------- */
  function startTypingRoles() {
    clearTimeout(typingTimer);
    const el = document.getElementById('roleTyped');
    const roles = lang === 'en' ? (data.profile.rolesEn || []) : (data.profile.rolesAr || []);
    if (!roles.length || !el) return;
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = roles[roleIdx % roles.length];
      if (!deleting) {
        charIdx++;
        el.textContent = current.slice(0, charIdx);
        if (charIdx >= current.length) {
          deleting = true;
          typingTimer = setTimeout(tick, 1800);
          return;
        }
        typingTimer = setTimeout(tick, 58);
      } else {
        charIdx--;
        el.textContent = current.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx++;
          typingTimer = setTimeout(tick, 320);
          return;
        }
        typingTimer = setTimeout(tick, 30);
      }
    }
    tick();
  }

  /* ---------- Modals ---------- */
  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add('open');
  }
  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  }

  /* ---------- 3D Tilt & Spotlight ---------- */
  function initTiltAndSpotlight() {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      if (card.dataset.tiltReady) return;
      card.dataset.tiltReady = '1';
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -9;
        const ry = ((x / rect.width) - 0.5) * 9;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* ---------- Portrait Mouse Parallax ---------- */
  function initPortraitParallax() {
    const stage = document.getElementById('portraitStage');
    if (!stage) return;
    window.addEventListener('mousemove', (e) => {
      if (window.innerWidth < 900) return;
      const dx = (e.clientX / window.innerWidth - 0.5) * 10;
      const dy = (e.clientY / window.innerHeight - 0.5) * -8;
      stage.style.transform = `perspective(1000px) rotateY(${dx}deg) rotateX(${dy}deg)`;
    });
  }

  /* ---------- Custom Cursor Glow ---------- */
  function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');
    const dot = document.getElementById('cursorDot');
    if (!glow || !dot) return;
    window.addEventListener('mousemove', (e) => {
      glow.style.opacity = '1';
      dot.style.opacity = '1';
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
      dot.style.left = e.clientX + 'px';
      dot.style.top = e.clientY + 'px';
    });
    document.addEventListener('mouseleave', () => {
      glow.style.opacity = '0';
      dot.style.opacity = '0';
    });
  }

  /* ---------- Constellation Particle Canvas ---------- */
  function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, pts;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(72, Math.floor((w * h) / 22000));
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.9 + 0.8
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 229, 255, 0.55)';
        ctx.fill();

        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 135) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(124, 92, 255, ${(1 - dist / 135) * 0.22})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    draw();
  }

  /* ---------- Scroll Effects ---------- */
  function observeReveals() {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal:not(.visible)').forEach((el) => io.observe(el));
  }

  function initScroll() {
    const nav = document.getElementById('navbar');
    const bar = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      nav.classList.toggle('scrolled', y > 36);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }, { passive: true });
  }

  /* ---------- Hidden Admin Panel Triggers ---------- */
  function bindSecretAdminTrigger(el) {
    if (!el) return;
    let clicks = 0;
    let timer = null;
    el.addEventListener('click', (e) => {
      clicks++;
      clearTimeout(timer);
      if (clicks >= 4) {
        e.preventDefault();
        clicks = 0;
        showToast(t('admin_opening'));
        setTimeout(() => { window.location.href = 'admin.html'; }, 380);
        return;
      }
      timer = setTimeout(() => { clicks = 0; }, 1100);
    });
  }

  /* ---------- Events ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    // Splash dismiss
    setTimeout(() => {
      const splash = document.getElementById('splash');
      if (splash) splash.classList.add('done');
    }, 950);

    applyLanguage();
    initParticles();
    initCursorGlow();
    initPortraitParallax();
    initScroll();

    // Language toggle
    document.getElementById('langToggle').addEventListener('click', () => {
      lang = lang === 'ar' ? 'en' : 'ar';
      applyLanguage();
    });

    // Mobile menu
    const menuBtn = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => navLinks.classList.remove('open')));

    // CV buttons
    document.getElementById('navCvBtn').addEventListener('click', handleCvAction);
    document.getElementById('heroCvBtn').addEventListener('click', handleCvAction);
    document.getElementById('printCvBtn').addEventListener('click', () => window.print());

    // Project filters
    document.getElementById('projectFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      document.querySelectorAll('#projectFilters .filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentProjectFilter = btn.getAttribute('data-filter');
      renderProjects();
    });

    // Skill filters
    document.getElementById('skillFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      document.querySelectorAll('#skillFilters .filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentSkillFilter = btn.getAttribute('data-filter');
      renderSkills();
    });

    // Contact Form -> WhatsApp / Email
    document.getElementById('contactForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const subj = document.getElementById('senderSubject').value.trim();
      const msg = document.getElementById('senderMsg').value.trim();
      const waNum = (data.contact.whatsapp || data.contact.phone || '').replace(/[^\d]/g, '');
      const text = encodeURIComponent(
        `الاسم: ${name}\nنوع المشروع: ${subj || 'استفسار عام'}\n\n${msg}`
      );
      window.open(`https://wa.me/${waNum}?text=${text}`, '_blank', 'noopener');
    });

    document.getElementById('sendEmailBtn').addEventListener('click', () => {
      const name = document.getElementById('senderName').value.trim();
      const subj = document.getElementById('senderSubject').value.trim() || 'New Project Inquiry';
      const msg = document.getElementById('senderMsg').value.trim();
      const body = encodeURIComponent(`From: ${name}\n\n${msg}`);
      window.location.href = `mailto:${data.contact.email}?subject=${encodeURIComponent(subj)}&body=${body}`;
    });

    // Modal closing
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) bd.classList.remove('open');
      });
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
      }
      // Hidden keyboard shortcut: Ctrl + Shift + A
      if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        showToast(t('admin_opening'));
        setTimeout(() => { window.location.href = 'admin.html'; }, 300);
      }
    });

    // Secret 4-click triggers on Navbar Brand & Footer Mark
    bindSecretAdminTrigger(document.getElementById('secretBrandTrigger'));
    bindSecretAdminTrigger(document.getElementById('secretFooterTrigger'));

    // Live sync if edited in another tab
    window.addEventListener('storage', (e) => {
      if (e.key === store.STORAGE_KEY) {
        data = store.loadData();
        renderAll();
      }
    });
  });
})();
