/* ═══════════════════════════════════════════════════
   YCTA — Main JavaScript
   ═══════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. AOS Animations ──────────────────────────── */
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });

  /* ── 2. Scroll Progress Bar ─────────────────────── */
  const progressBar = document.getElementById('scrollProgress');
  const header      = document.getElementById('header');
  const backToTop   = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollTop  = document.documentElement.scrollTop;
    const scrollMax  = document.documentElement.scrollHeight - window.innerHeight;
    const pct        = scrollMax > 0 ? (scrollTop / scrollMax) * 100 : 0;

    if (progressBar) progressBar.style.width = pct + '%';
    if (header) header.classList.toggle('scrolled', scrollTop > 60);
    if (backToTop) backToTop.classList.toggle('visible', scrollTop > 400);
  }, { passive: true });

  /* ── 3. Back to Top ─────────────────────────────── */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── 4. Mobile Nav Toggle ───────────────────────── */
  const mobileToggle = document.getElementById('mobileToggle');
  const navbar       = document.getElementById('navbar');

  if (mobileToggle && navbar) {
    mobileToggle.addEventListener('click', () => {
      navbar.classList.toggle('open');
      const icon = mobileToggle.querySelector('i');
      if (icon) {
        icon.classList.toggle('bi-list');
        icon.classList.toggle('bi-x-lg');
      }
    });

    // Close on nav link click
    navbar.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navbar.classList.remove('open');
        const icon = mobileToggle.querySelector('i');
        if (icon) {
          icon.classList.add('bi-list');
          icon.classList.remove('bi-x-lg');
        }
      });
    });
  }

  /* ── 5. Active Nav Link on Scroll ──────────────── */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px',
    threshold: 0,
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  /* ── 6. Counter Animation ───────────────────────── */
  const counters = document.querySelectorAll('.counter[data-target]');

  const easeOutQuad = t => t * (2 - t);

  function animateCounter(el) {
    const target   = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1800;
    const start    = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = easeOutQuad(progress);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  counters.forEach(c => counterObserver.observe(c));

  /* ── 7. GLightbox Gallery ───────────────────────── */
  if (typeof GLightbox !== 'undefined') {
    GLightbox({
      selector: '.glightbox',
      touchNavigation: true,
      loop: true,
      autoplayVideos: false,
    });
  }

  /* ── 8. Smooth Scroll for Anchor Links ──────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const headerH = document.getElementById('header')?.offsetHeight || 72;
        const targetY = target.getBoundingClientRect().top + window.pageYOffset - headerH - 10;
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    });
  });

  /* ── 9. Apply Admin Content (localStorage) ──────── */
  applyAdminContent();

});

function fixLocalImg(src) {
  if (!src) return '';
  if (src.includes('1709101868')) return 'assets/img/news-1.jpg';
  if (src.includes('1673358098')) return 'assets/img/news-3.jpg';
  if (src.includes('1673344236')) return 'assets/img/news-2.jpg';
  return src;
}

/* ── Admin Content Application ─────────────────────── */
function applyAdminContent() {
  try {
    const saved = localStorage.getItem('ycta_admin_content');
    if (!saved) return;
    const data = JSON.parse(saved);

    // Apply text overrides
    if (data.textOverrides) {
      Object.entries(data.textOverrides).forEach(([selector, text]) => {
        const el = document.querySelector(selector);
        if (el) el.innerHTML = text;
      });
    }

    // Apply news items
    if (data.newsItems && Array.isArray(data.newsItems)) {
      const grid = document.querySelector('.news-grid');
      if (grid) {
        grid.innerHTML = data.newsItems.map(item => {
          const href = (item.url && !item.url.includes('yemenclubta.com/news/') && item.url !== '#')
            ? item.url
            : ('news-detail.html?id=' + encodeURIComponent(item.id || 1));
          const imgSrc = fixLocalImg(item.img || '');
          return `
          <div class="news-card">
            <div class="nc-img">
              <img src="${imgSrc}" alt="${item.title}" onerror="this.parentElement.classList.add('no-img')" loading="lazy" />
              <div class="nc-cat">${item.category || 'أخبار النادي'}</div>
            </div>
            <div class="nc-body">
              <div class="nc-meta"><i class="bi bi-clock"></i> <span>${item.date}</span></div>
              <h4><a href="${href}">${item.title}</a></h4>
              <a href="${href}" class="nc-read">اقرأ المزيد <i class="bi bi-arrow-left"></i></a>
            </div>
          </div>`;
        }).join('');
      }
    }

    // Apply gallery images
    if (data.galleryImages && Array.isArray(data.galleryImages)) {
      const grid = document.querySelector('.gallery-grid');
      if (grid) {
        grid.innerHTML = data.galleryImages.map((rawSrc, i) => {
          const src = fixLocalImg(rawSrc);
          return `
          <a href="${src}" class="glightbox g-item ${i === 3 ? 'wide' : ''}" data-gallery="ycta-gallery">
            <img src="${src}" alt="صورة ${i+1}" loading="lazy" onerror="this.closest('.g-item').classList.add('img-err')" />
            <div class="g-overlay"><i class="bi bi-zoom-in"></i></div>
          </a>`;
        }).join('');
      }
    }

  } catch(e) {
    console.warn('Admin content apply error:', e);
  }
}
