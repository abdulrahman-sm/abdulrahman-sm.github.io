// ============================================================================
// AL-MALEK TRADING & IMPORTING CO. — PUBLIC WEBSITE ENGINE
// ============================================================================

(function () {
  let cmsData = getCmsData();
  let currentLang = getLang(cmsData);
  let activeSlide = 0;
  let slideTimer = null;
  let activeAboutTab = 'who';
  let activeAgencyFilter = 'all';
  let activeModalDevice = null;

  // Escape HTML safely
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Apply brand appearance variables & logos
  function applyAppearance() {
    const app = cmsData.appearance || {};
    const root = document.documentElement;
    if (app.primaryColor) root.style.setProperty('--brand', app.primaryColor);
    if (app.primaryDark) root.style.setProperty('--brand-dark', app.primaryDark);
    if (app.navyColor) root.style.setProperty('--navy', app.navyColor);
    if (app.navyLight) root.style.setProperty('--navy-light', app.navyLight);

    const headerLogo = document.getElementById('headerLogoImg');
    const preloaderLogo = document.getElementById('preloaderLogo');
    const footerLogo = document.getElementById('footerLogoImg');
    const favicon = document.getElementById('siteFavicon');

    if (headerLogo && app.logoUrl) headerLogo.src = app.logoUrl;
    if (preloaderLogo && app.logoUrl) preloaderLogo.src = app.logoUrl;
    if (footerLogo && app.footerLogoUrl) footerLogo.src = app.footerLogoUrl;
    if (favicon && app.faviconUrl) favicon.href = app.faviconUrl;
  }

  // Apply section visibility flags from Admin
  function applyVisibility() {
    const vis = cmsData.visibility || {};
    const map = {
      heroSection: vis.hero !== false,
      statsSection: vis.stats !== false,
      services: vis.services !== false,
      about: vis.about !== false,
      milestonesSection: vis.milestones !== false,
      medical: vis.medical !== false,
      pharmaceutical: vis.pharma !== false,
      idaSection: vis.ida !== false,
      partners: vis.partners !== false,
      news: vis.news !== false,
      contact: vis.contact !== false
    };
    Object.keys(map).forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.style.display = map[id] ? '' : 'none';
    });
  }

  // Apply language direction & static UI dictionary
  function applyLanguageMeta() {
    const html = document.documentElement;
    html.lang = currentLang;
    html.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    const ui = UI_LABELS[currentLang] || UI_LABELS.ar;
    document.querySelectorAll('[data-ui]').forEach((el) => {
      const key = el.getAttribute('data-ui');
      if (ui[key]) el.textContent = ui[key];
    });

    document.querySelectorAll('.lang-btn-label').forEach((el) => {
      el.textContent = ui.langSwitch;
    });
    const topBtn = document.getElementById('topLangBtn');
    const hdrBtn = document.getElementById('headerLangBtn');
    if (topBtn) topBtn.title = ui.langSwitchTitle;
    if (hdrBtn) hdrBtn.title = ui.langSwitchTitle;

    const compName = tField(cmsData.site.companyName, currentLang);
    const shortName = tField(cmsData.site.shortName, currentLang);
    document.title = `${compName} | ${shortName}`;
  }

  // Render Topbar & Footer social/contact info
  function renderSiteChrome() {
    const s = cmsData.site;
    const emailEl = document.getElementById('topEmailText');
    const emailLink = document.getElementById('topEmailLink');
    const phoneEl = document.getElementById('topPhoneText');
    const phoneLink = document.getElementById('topPhoneLink');

    if (emailEl) emailEl.textContent = s.email;
    if (emailLink) emailLink.href = `mailto:${s.email}`;
    if (phoneEl) phoneEl.textContent = s.sanaaPhone;
    if (phoneLink) phoneLink.href = `tel:${s.sanaaPhone.replace(/[^+\d]/g, '')}`;

    const socialMap = [
      { key: 'facebook', icon: 'bxl-facebook', label: 'Facebook' },
      { key: 'twitter', icon: 'bxl-twitter', label: 'Twitter / X' },
      { key: 'instagram', icon: 'bxl-instagram', label: 'Instagram' },
      { key: 'youtube', icon: 'bxl-youtube', label: 'YouTube' },
      { key: 'telegram', icon: 'bxl-telegram', label: 'Telegram' }
    ];
    const socialHtml = socialMap
      .filter((item) => s.social && s.social[item.key])
      .map(
        (item) =>
          `<a href="${esc(s.social[item.key])}" target="_blank" rel="noopener noreferrer" aria-label="${item.label}"><i class="bx ${item.icon}"></i></a>`
      )
      .join('');

    const topSoc = document.getElementById('topSocialLinks');
    const footSoc = document.getElementById('footerSocialLinks');
    if (topSoc) topSoc.innerHTML = socialHtml;
    if (footSoc) footSoc.innerHTML = socialHtml;

    // Contact & Footer details
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setText('sanaaAddressText', tField(s.sanaaAddress, currentLang));
    setText('adenAddressText', tField(s.adenAddress, currentLang));
    setText('contactEmailPrimary', s.email);
    setText('contactEmailSecondary', s.secondaryEmail || '');
    setText('workingHoursText', tField(s.workingHours, currentLang));

    const sanaaPhoneLink = document.getElementById('sanaaPhoneLink');
    if (sanaaPhoneLink) {
      sanaaPhoneLink.textContent = s.sanaaPhone;
      sanaaPhoneLink.href = `tel:${s.sanaaPhone.replace(/[^+\d]/g, '')}`;
    }
    const adenPhoneLink = document.getElementById('adenPhoneLink');
    if (adenPhoneLink) {
      adenPhoneLink.textContent = s.adenPhone;
      adenPhoneLink.href = `tel:${s.adenPhone.replace(/[^+\d]/g, '')}`;
    }

    setText('footerTagline', tField(s.tagline, currentLang));
    setText('footerEmail', s.email);
    setText('footerPhoneSanaa', `${currentLang === 'ar' ? 'صنعاء' : "Sana'a"}: ${s.sanaaPhone}`);
    setText('footerPhoneAden', `${currentLang === 'ar' ? 'عدن' : 'Aden'}: ${s.adenPhone}`);
    setText('footerAddrSanaa', tField(s.sanaaAddress, currentLang));
    setText('footerAddrAden', tField(s.adenAddress, currentLang));
    setText('footerCopyright', tField(s.copyright, currentLang));
    setText('footerDevCredit', tField(s.developerCredit, currentLang));

    // Splash screen bilingual copy
    setText('splashPillText', currentLang === 'ar' ? 'مرحباً بكم' : 'WELCOME');
    setText('splashTitleText', tField(s.companyName, currentLang));
    setText('splashSubText', tField(s.tagline, currentLang));
    setText('splashSkipLabel', currentLang === 'ar' ? 'دخول مباشر' : 'Enter Site');
  }

  // Hero Carousel
  function renderHero() {
    const slides = cmsData.heroSlides || [];
    const container = document.getElementById('heroSlides');
    const dotsWrap = document.getElementById('heroDots');
    if (!container || !dotsWrap) return;

    if (activeSlide >= slides.length) activeSlide = 0;

    const ui = UI_LABELS[currentLang];
    container.innerHTML = slides
      .map(
        (sl, idx) => `
      <div class="hero-slide ${idx === activeSlide ? 'active' : ''}">
        <div class="hero-bg" style="background-image: url('${esc(sl.image)}')"></div>
        <div class="hero-overlay"></div>
        <div class="container">
          <div class="hero-content">
            <span class="hero-badge"><i class="bx bx-check-shield"></i> ${esc(tField(sl.badge, currentLang))}</span>
            <h1 class="hero-title">${esc(tField(sl.title, currentLang))}</h1>
            <p class="hero-subtitle">${esc(tField(sl.subtitle, currentLang))}</p>
            <div class="hero-cta-row">
              <a href="${esc(sl.ctaLink || '#services')}" class="btn btn-primary">${esc(tField(sl.ctaText, currentLang))}</a>
              <a href="#contact" class="btn btn-outline-light">${esc(ui.navContact)}</a>
            </div>
          </div>
        </div>
      </div>`
      )
      .join('');

    dotsWrap.innerHTML = slides
      .map(
        (_, idx) =>
          `<button type="button" class="hero-dot ${idx === activeSlide ? 'active' : ''}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>`
      )
      .join('');

    dotsWrap.querySelectorAll('.hero-dot').forEach((btn) => {
      btn.addEventListener('click', () => {
        goToSlide(Number(btn.dataset.slide));
      });
    });
  }

  function goToSlide(idx) {
    const slides = cmsData.heroSlides || [];
    if (!slides.length) return;
    activeSlide = (idx + slides.length) % slides.length;
    document.querySelectorAll('.hero-slide').forEach((el, i) => {
      el.classList.toggle('active', i === activeSlide);
    });
    document.querySelectorAll('.hero-dot').forEach((el, i) => {
      el.classList.toggle('active', i === activeSlide);
    });
  }

  function startSlideTimer() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => {
      goToSlide(activeSlide + 1);
    }, 6000);
  }

  // Stats
  function renderStats() {
    const grid = document.getElementById('statsGrid');
    if (!grid) return;
    grid.innerHTML = (cmsData.stats || [])
      .map(
        (st) => `
      <div class="stat-item">
        <div class="stat-icon"><i class="bx ${esc(st.icon || 'bx-award')}"></i></div>
        <div>
          <div class="stat-value" dir="ltr">${esc(st.value)}</div>
          <div class="stat-label">${esc(tField(st.label, currentLang))}</div>
        </div>
      </div>`
      )
      .join('');
  }

  // Services / Sectors
  function renderServices() {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;
    grid.innerHTML = (cmsData.services || [])
      .map(
        (srv) => `
      <article class="service-card">
        <a href="${esc(srv.link || '#medical')}" class="service-card-media">
          <img src="${esc(srv.image)}" alt="${esc(tField(srv.title, currentLang))}" loading="lazy" />
          <span class="service-card-tag">${esc(tField(srv.tag, currentLang))}</span>
          <span class="service-card-icon"><i class="bx ${esc(srv.icon || 'bx-plus-medical')}"></i></span>
        </a>
        <div class="service-card-body">
          <h3>${esc(tField(srv.title, currentLang))}</h3>
          <p>${esc(tField(srv.description, currentLang))}</p>
        </div>
      </article>`
      )
      .join('');
  }

  // About & Chairman
  function renderAbout() {
    const ab = cmsData.about || {};
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };

    const imgEl = document.getElementById('chairmanImg');
    if (imgEl && ab.chairmanImage) imgEl.src = ab.chairmanImage;

    setText('chairmanLabelBadge', tField(ab.chairmanLabel, currentLang));
    setText('chairmanQuoteText', tField(ab.chairmanMessage, currentLang));
    setText('chairmanNameText', tField(ab.chairmanName, currentLang));
    setText('companyShortBadge', tField(cmsData.site.shortName, currentLang));
    setText('aboutBadge', tField(ab.subtitle, currentLang));
    setText('aboutHeading', tField(ab.title, currentLang));
    setText('aboutTaglineText', tField(cmsData.site.tagline, currentLang));

    renderAboutTabContent();
  }

  function renderAboutTabContent() {
    const ab = cmsData.about || {};
    const panel = document.getElementById('aboutTabPanel');
    if (!panel) return;
    const textMap = {
      who: tField(ab.description, currentLang),
      vision: tField(ab.vision, currentLang),
      mission: tField(ab.mission, currentLang),
      values: tField(ab.values, currentLang)
    };
    panel.textContent = textMap[activeAboutTab] || textMap.who;
  }

  // Milestones
  function renderMilestones() {
    const grid = document.getElementById('milestonesGrid');
    if (!grid) return;
    grid.innerHTML = (cmsData.milestones || [])
      .map(
        (ms) => `
      <div class="milestone-card">
        <div class="milestone-year">${esc(ms.year)}</div>
        <h3>${esc(tField(ms.title, currentLang))}</h3>
        <p>${esc(tField(ms.description, currentLang))}</p>
      </div>`
      )
      .join('');
  }

  // Medical Devices
  function renderMedical() {
    const grid = document.getElementById('medicalGrid');
    if (!grid) return;
    const ui = UI_LABELS[currentLang];
    grid.innerHTML = (cmsData.medicalProducts || [])
      .map(
        (dev, idx) => `
      <article class="device-card">
        <div class="device-media">
          <span class="device-brand-pill">${esc(dev.brand)}</span>
          <img src="${esc(dev.image)}" alt="${esc(tField(dev.name, currentLang))}" loading="lazy" />
        </div>
        <div class="device-body">
          <span class="device-cat">${esc(tField(dev.category, currentLang))}</span>
          <h3>${esc(tField(dev.name, currentLang))}</h3>
          <p>${esc(tField(dev.summary, currentLang))}</p>
          <button type="button" class="btn btn-primary btn-sm" data-device-idx="${idx}">
            <i class="bx bx-detail"></i> ${esc(ui.btnSpecs)}
          </button>
        </div>
      </article>`
      )
      .join('');

    grid.querySelectorAll('[data-device-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openDeviceModal(Number(btn.dataset.deviceIdx));
      });
    });
  }

  function openDeviceModal(idx) {
    const dev = (cmsData.medicalProducts || [])[idx];
    if (!dev) return;
    activeModalDevice = dev;

    document.getElementById('modalDeviceImg').src = dev.image;
    document.getElementById('modalDeviceBrand').textContent = `${dev.brand} • ${tField(dev.category, currentLang)}`;
    document.getElementById('modalDeviceTitle').textContent = tField(dev.name, currentLang);
    document.getElementById('modalDeviceSummary').textContent = tField(dev.summary, currentLang);

    const specs = (dev.specs && dev.specs[currentLang]) || (dev.specs && dev.specs.en) || [];
    document.getElementById('modalDeviceSpecs').innerHTML = specs.map((s) => `<li>${esc(s)}</li>`).join('');

    const modal = document.getElementById('deviceModal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeDeviceModal() {
    const modal = document.getElementById('deviceModal');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  // Agencies
  function renderAgencies() {
    const grid = document.getElementById('agenciesGrid');
    if (!grid) return;
    const list = (cmsData.agencies || []).filter(
      (ag) => activeAgencyFilter === 'all' || ag.category === activeAgencyFilter
    );
    grid.innerHTML = list
      .map(
        (ag) => `
      <div class="agency-card">
        <div class="agency-logo-wrap">
          <img src="${esc(ag.logo)}" alt="${esc(ag.name)}" loading="lazy" />
        </div>
        <strong>${esc(ag.name)}</strong>
        <span>${esc(tField(ag.note, currentLang))}</span>
      </div>`
      )
      .join('');
  }

  // IDA Foundation
  function renderIda() {
    const ida = cmsData.ida || {};
    const imgEl = document.getElementById('idaImg');
    if (imgEl && ida.image) imgEl.src = ida.image;
    document.getElementById('idaBadge').textContent = tField(ida.badge, currentLang);
    document.getElementById('idaTitle').textContent = tField(ida.title, currentLang);
    document.getElementById('idaDesc').textContent = tField(ida.description, currentLang);

    document.getElementById('idaMetrics').innerHTML = (ida.highlights || [])
      .map(
        (h) => `
      <div class="ida-metric-box">
        <strong dir="ltr">${esc(h.value)}</strong>
        <span>${esc(tField(h.label, currentLang))}</span>
      </div>`
      )
      .join('');
  }

  // Partners
  function renderPartners() {
    const grid = document.getElementById('partnersGrid');
    if (!grid) return;
    grid.innerHTML = (cmsData.partners || [])
      .map(
        (pt) => `
      <div class="partner-card" title="${esc(pt.name)}">
        <img src="${esc(pt.logo)}" alt="${esc(pt.name)}" loading="lazy" />
      </div>`
      )
      .join('');
  }

  // News
  function renderNews() {
    const grid = document.getElementById('newsGrid');
    if (!grid) return;
    grid.innerHTML = (cmsData.news || [])
      .map(
        (nw) => `
      <article class="news-card">
        <div class="news-media">
          <img src="${esc(nw.image)}" alt="${esc(tField(nw.title, currentLang))}" loading="lazy" />
          <span class="news-tag">${esc(tField(nw.tag, currentLang))}</span>
        </div>
        <div class="news-body">
          <span class="news-date"><i class="bx bx-calendar"></i> ${esc(nw.date)}</span>
          <h3>${esc(tField(nw.title, currentLang))}</h3>
          <p>${esc(tField(nw.summary, currentLang))}</p>
        </div>
      </article>`
      )
      .join('');
  }

  // Full render pass
  function renderAll() {
    applyAppearance();
    applyVisibility();
    applyLanguageMeta();
    renderSiteChrome();
    renderHero();
    renderStats();
    renderServices();
    renderAbout();
    renderMilestones();
    renderMedical();
    renderAgencies();
    renderIda();
    renderPartners();
    renderNews();
  }

  // Hidden 4-click admin portal trigger on the brand logo
  function setupHiddenAdminTrigger(el) {
    if (!el) return;
    let clickCount = 0;
    let resetTimer = null;

    el.addEventListener('click', (e) => {
      clickCount += 1;
      clearTimeout(resetTimer);

      if (clickCount >= 2) {
        // Prevent anchor scroll jitter while rapidly clicking toward 4
        e.preventDefault();
      }

      if (clickCount >= 4) {
        e.preventDefault();
        clickCount = 0;
        el.classList.add('secret-pulse');
        setTimeout(() => {
          window.location.href = 'admin.html';
        }, 120);
        return;
      }

      resetTimer = setTimeout(() => {
        clickCount = 0;
      }, 2400);
    });
  }

  function bindEvents() {
    // Language Switcher
    const toggleLanguage = () => {
      currentLang = currentLang === 'ar' ? 'en' : 'ar';
      setLang(currentLang);
      renderAll();
    };
    document.getElementById('topLangBtn')?.addEventListener('click', toggleLanguage);
    document.getElementById('headerLangBtn')?.addEventListener('click', toggleLanguage);

    // Mobile Menu
    const nav = document.getElementById('mainNav');
    document.getElementById('mobileMenuBtn')?.addEventListener('click', () => {
      nav?.classList.toggle('open');
    });
    nav?.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => nav.classList.remove('open'));
    });

    // Hero Controls
    document.getElementById('heroPrev')?.addEventListener('click', () => {
      goToSlide(activeSlide - 1);
      startSlideTimer();
    });
    document.getElementById('heroNext')?.addEventListener('click', () => {
      goToSlide(activeSlide + 1);
      startSlideTimer();
    });
    const heroSec = document.getElementById('heroSection');
    heroSec?.addEventListener('mouseenter', () => clearInterval(slideTimer));
    heroSec?.addEventListener('mouseleave', startSlideTimer);

    // About Tabs
    document.querySelectorAll('.about-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeAboutTab = btn.dataset.tab;
        document.querySelectorAll('.about-tab').forEach((t) => t.classList.remove('active'));
        btn.classList.add('active');
        renderAboutTabContent();
      });
    });

    // Agency Filters
    document.querySelectorAll('.filter-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeAgencyFilter = btn.dataset.filter;
        document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
        btn.classList.add('active');
        renderAgencies();
      });
    });

    // Device Modal
    document.getElementById('deviceModalClose')?.addEventListener('click', closeDeviceModal);
    document.getElementById('modalCloseBtn')?.addEventListener('click', closeDeviceModal);
    document.getElementById('deviceModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'deviceModal') closeDeviceModal();
    });
    document.getElementById('modalRequestBtn')?.addEventListener('click', () => {
      const devName = activeModalDevice ? tField(activeModalDevice.name, currentLang) : '';
      closeDeviceModal();
      const msgBox = document.getElementById('cMessage');
      const sectorSel = document.getElementById('cSector');
      if (sectorSel) sectorSel.value = 'medical';
      if (msgBox) {
        msgBox.value =
          currentLang === 'ar'
            ? `نرغب في الحصول على عرض سعر وتفاصيل توريد لجهاز: ${devName}`
            : `We would like to request a quotation and delivery details for: ${devName}`;
      }
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });

    // Contact Form
    document.getElementById('contactForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cName').value.trim();
      const org = document.getElementById('cOrg').value.trim();
      const email = document.getElementById('cEmail').value.trim();
      const phone = document.getElementById('cPhone').value.trim();
      const sector = document.getElementById('cSector').value;
      const message = document.getElementById('cMessage').value.trim();

      saveInboxMessage({ name, org, email, phone, sector, message });
      e.target.reset();

      const alertBox = document.getElementById('contactSuccessMsg');
      alertBox.textContent = UI_LABELS[currentLang].formSuccess;
      alertBox.hidden = false;
      setTimeout(() => {
        alertBox.hidden = true;
      }, 6000);
    });

    // Scroll Header & Scroll-Top Button
    const header = document.getElementById('siteHeader');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      header?.classList.toggle('scrolled', y > 30);
      scrollTopBtn?.classList.toggle('visible', y > 400);
    });
    scrollTopBtn?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Secret 4-click logo trigger (navbar + footer logo)
    setupHiddenAdminTrigger(document.getElementById('brandLogoTrigger'));
    setupHiddenAdminTrigger(document.getElementById('footerLogoTrigger'));

    // Live sync if admin edits in another tab
    window.addEventListener('storage', (e) => {
      if (e.key === CMS_STORAGE_KEY) {
        cmsData = getCmsData();
        renderAll();
      }
    });
  }

  // Boot
  document.addEventListener('DOMContentLoaded', () => {
    renderAll();
    bindEvents();
    startSlideTimer();

    const preloader = document.getElementById('preloader');
    const closeSplash = () => preloader?.classList.add('done');
    document.getElementById('splashSkipBtn')?.addEventListener('click', closeSplash);
    if (preloader) {
      setTimeout(closeSplash, 2200);
    }
  });
})();
