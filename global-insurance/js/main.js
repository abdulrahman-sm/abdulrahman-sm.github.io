// =====================================================
// GLOBAL INSURANCE — MAIN JAVASCRIPT
// =====================================================

// --- State ---
let currentLang = localStorage.getItem('globalLang') || 'ar';
let currentSlide = 0;
let sliderInterval = null;
let countersStarted = false;

// =====================================================
// INIT
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  applyLang(currentLang);
  renderServices();
  initAOS();
  initSlider();
  initScrollEffects();
  initCounters();
  hidePreloader();
  loadAdminOverrides();
});

// =====================================================
// PRELOADER
// =====================================================
function hidePreloader() {
  setTimeout(() => {
    const pre = document.getElementById('preloader');
    if (pre) {
      pre.classList.add('hidden');
      setTimeout(() => pre.remove(), 600);
    }
  }, 1800);
}

// =====================================================
// LANGUAGE SYSTEM
// =====================================================
function toggleLang() {
  currentLang = currentLang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('globalLang', currentLang);
  applyLang(currentLang);
  showToast(currentLang === 'ar' ? 'تم التبديل إلى العربية' : 'Switched to English', 'teal');
}

function applyLang(lang) {
  const body = document.getElementById('body-root');
  const dict = translations[lang];

  // RTL / LTR
  if (lang === 'ar') {
    document.documentElement.setAttribute('lang', 'ar');
    document.documentElement.setAttribute('dir', 'rtl');
    body.classList.remove('ltr-layout');
    body.classList.add('rtl-layout');
  } else {
    document.documentElement.setAttribute('lang', 'en');
    document.documentElement.setAttribute('dir', 'ltr');
    body.classList.remove('rtl-layout');
    body.classList.add('ltr-layout');
  }

  // Update label
  document.getElementById('langLabel').textContent = lang === 'ar' ? 'English' : 'عربي';

  // Translate all data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key].replace(/\n/g, '<br>');
    }
  });

  // Translate placeholders
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (dict[key] !== undefined) el.placeholder = dict[key];
  });

  // Update page title
  if (dict.page_title) document.title = dict.page_title;

  // Re-render services in correct language
  renderServices();
}

// =====================================================
// SERVICES RENDER
// =====================================================
function renderServices() {
  const grid = document.getElementById('servicesGrid');
  if (!grid) return;
  const data = servicesData[currentLang];

  // Load admin overrides if any
  const overrides = JSON.parse(localStorage.getItem('adminServices') || '[]');

  grid.innerHTML = data.map((s, i) => {
    const ov = overrides[i] || {};
    const title = ov.title || s.title;
    const desc = ov.desc || s.desc;
    const icon = ov.icon || s.icon;
    return `
    <div class="service-card" data-aos="fade-up" data-aos-delay="${(i % 4) * 80}">
      <div class="service-num">0${i + 1 < 10 ? '' : ''}${i + 1}</div>
      <div class="service-icon-wrap"><i class="${icon}"></i></div>
      <h3 class="service-title">${title}</h3>
      <p class="service-desc">${desc}</p>
      <a href="#contact" class="service-link">
        ${currentLang === 'ar' ? 'اكتشف الخدمة ←' : 'Learn More →'}
      </a>
    </div>
    `;
  }).join('');
}

// =====================================================
// HERO SLIDER
// =====================================================
function initSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;
  startSliderAuto();
}

function startSliderAuto() {
  clearInterval(sliderInterval);
  sliderInterval = setInterval(() => changeSlide(1), 5000);
}

function changeSlide(dir) {
  const slides = document.querySelectorAll('.hero-slide');
  if (!slides.length) return;
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + dir + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  updateDots();
  startSliderAuto();
}

function goToSlide(idx) {
  const slides = document.querySelectorAll('.hero-slide');
  slides[currentSlide].classList.remove('active');
  currentSlide = idx;
  slides[currentSlide].classList.add('active');
  updateDots();
  startSliderAuto();
}

function updateDots() {
  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });
}

// =====================================================
// SCROLL EFFECTS
// =====================================================
function initScrollEffects() {
  const header = document.getElementById('mainHeader');
  const backToTop = document.getElementById('backToTop');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header shadow
    if (header) header.classList.toggle('scrolled', scrollY > 50);

    // Back to top
    if (backToTop) backToTop.classList.toggle('show', scrollY > 400);

    // Active nav
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(l => l.classList.remove('active'));
        const id = section.getAttribute('id');
        document.querySelectorAll(`.nav-link[href="#${id}"]`).forEach(l => l.classList.add('active'));
      }
    });

    // Trigger counters
    if (!countersStarted) {
      const statSection = document.querySelector('.stats-section');
      if (statSection) {
        const rect = statSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          startCounters();
          countersStarted = true;
        }
      }
    }
  });
}

// =====================================================
// COUNTER ANIMATION
// =====================================================
function initCounters() {
  // Also watch hero stats on page load
  const heroStats = document.querySelectorAll('.hero .stat-num[data-count]');
  setTimeout(() => animateCounters(heroStats), 2200);
}

function startCounters() {
  const statNums = document.querySelectorAll('.stats-section .stat-number[data-count]');
  animateCounters(statNums);
}

function animateCounters(elements) {
  elements.forEach(el => {
    const target = parseInt(el.getAttribute('data-count'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + (target >= 100 ? '+' : '');
    }, 16);
  });
}

// =====================================================
// MOBILE MENU
// =====================================================
function toggleMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (!hamburger || !mobileNav) return;
  hamburger.classList.toggle('open');
  mobileNav.classList.toggle('open');
}

function closeMenu() {
  document.getElementById('hamburger')?.classList.remove('open');
  document.getElementById('mobileNav')?.classList.remove('open');
}

// Close on outside click
document.addEventListener('click', e => {
  const header = document.getElementById('mainHeader');
  if (header && !header.contains(e.target)) closeMenu();
});

// =====================================================
// TABS
// =====================================================
function switchTab(btn, id) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  btn.classList.add('active');
  const tab = document.getElementById('tab-' + id);
  if (tab) tab.classList.add('active');
}

// =====================================================
// SCROLL TO TOP
// =====================================================
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// =====================================================
// CONTACT FORM
// =====================================================
function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const msgDiv = document.getElementById('formMsg');
  const dict = translations[currentLang];

  btn.disabled = true;
  btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> ${currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...'}`;

  // Simulate form submission + save to admin
  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = `<i class="fas fa-paper-plane"></i> ${dict.form_send}`;
    msgDiv.className = 'form-feedback success';
    msgDiv.textContent = dict.form_success;

    // Save message to localStorage for admin panel
    const msgs = JSON.parse(localStorage.getItem('adminMessages') || '[]');
    msgs.unshift({
      name: document.getElementById('f_name').value,
      email: document.getElementById('f_email').value,
      subject: document.getElementById('f_subject').value,
      service: document.getElementById('f_service').value,
      message: document.getElementById('f_message').value,
      time: new Date().toLocaleString('ar-YE'),
      unread: true
    });
    localStorage.setItem('adminMessages', JSON.stringify(msgs));
    // Notify admin panel if open
    localStorage.setItem('newContactMessage', Date.now().toString());

    e.target.reset();
    setTimeout(() => { msgDiv.className = 'form-feedback'; msgDiv.textContent = ''; }, 5000);
    showToast(dict.form_success.replace('✓ ', ''), 'teal');
  }, 1500);
}

// =====================================================
// PDF DOWNLOAD
// =====================================================
function downloadPDF() {
  window.open('https://globalye.com/wp-content/uploads/2021/09/Global-General-Conditions.pdf', '_blank');
}

// =====================================================
// TOAST NOTIFICATION
// =====================================================
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.className = 'toast show' + (type ? ' ' + type : '');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.className = 'toast'; }, 3500);
}

// =====================================================
// AOS INIT
// =====================================================
function initAOS() {
  if (typeof AOS !== 'undefined') {
    AOS.init({ once: true, duration: 700, easing: 'ease-out-cubic', offset: 60 });
  }
}

// =====================================================
// ADMIN OVERRIDES LOADER
// =====================================================
function loadAdminOverrides() {
  // Load content overrides saved from admin panel
  const overrides = JSON.parse(localStorage.getItem('adminContent') || '{}');

  if (overrides.company_slogan) {
    document.querySelectorAll('[data-i18n="hero_title_1"]').forEach(el => {
      el.textContent = overrides.company_slogan;
    });
  }
  if (overrides.company_hero_sub) {
    document.querySelectorAll('[data-i18n="hero_sub_1"]').forEach(el => {
      el.textContent = overrides.company_hero_sub;
    });
  }
  if (overrides.contact_email) {
    document.querySelectorAll('[data-i18n="email"]').forEach(el => {
      el.textContent = overrides.contact_email;
    });
  }
  if (overrides.contact_phone) {
    document.querySelectorAll('[data-i18n="phone"]').forEach(el => {
      el.textContent = overrides.contact_phone;
    });
  }
  if (overrides.social_fb) {
    const fb = document.querySelector('.footer-social a[aria-label="Facebook"]');
    if (fb) fb.href = overrides.social_fb;
  }
  if (overrides.social_wa) {
    const wa = document.querySelector('.footer-social a[aria-label="WhatsApp"]');
    if (wa) wa.href = overrides.social_wa;
  }

  // Apply custom primary color if set
  if (overrides.primary_color) {
    document.documentElement.style.setProperty('--purple', overrides.primary_color);
  }
  if (overrides.secondary_color) {
    document.documentElement.style.setProperty('--teal', overrides.secondary_color);
  }
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});
