/**
 * Warrid Website Configuration
 * لتغيير رابط تحميل الـ APK مستقبلاً (مثلاً إلى GitHub Releases أو Google Drive):
 * عدّل السطرين التاليين فقط.
 */
const WARRID_CONFIG = {
  arm64ApkUrl: './downloads/warrid-v1.0.0-arm64.apk',
  fallbackApkUrl:
    window.location.hostname === 'warrid-app.web.app' || window.location.hostname === 'warrid-app.firebaseapp.com'
      ? 'https://warrid-app.netlify.app/downloads/warrid-v1.0.0-arm64.apk'
      : 'https://warrid-app.web.app/downloads/warrid-v1.0.0-arm64.apk',
  supportWhatsApp: '967776747771',
};

document.addEventListener('DOMContentLoaded', () => {
  // Apply configured APK URLs
  const dlBtn = document.getElementById('dlArm64Btn');
  if (dlBtn) dlBtn.setAttribute('href', WARRID_CONFIG.arm64ApkUrl);
  const dlFallback = document.getElementById('dlFallbackBtn');
  if (dlFallback) dlFallback.setAttribute('href', WARRID_CONFIG.fallbackApkUrl);

  // ── 1. Scroll Progress Bar & Active Nav Link ───────────────────────────────
  const scrollBar = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a'));
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  function onScroll() {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight;
    const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    if (scrollBar) scrollBar.style.transform = `scaleX(${pct})`;
    if (navbar) navbar.classList.toggle('is-scrolled', window.scrollY > 24);

    let currentId = '';
    const mid = window.scrollY + 180;
    sections.forEach((sec) => {
      if (sec.offsetTop <= mid) currentId = sec.id;
    });
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── 2. Scroll Reveal Observer (with viewport fallback so nothing stays hidden)
  const revealAllVisible = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight || 900;
    document.querySelectorAll('.reveal:not(.visible)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 120) el.classList.add('visible');
    });
  };
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px 100px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  window.addEventListener('scroll', revealAllVisible, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(revealAllVisible, 80));
  revealAllVisible();

  // ── 3. Mobile Drawer ───────────────────────────────────────────────────────
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const toggleDrawer = (open) => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuToggle?.addEventListener('click', () => toggleDrawer(true));
  drawerClose?.addEventListener('click', () => toggleDrawer(false));
  mobileDrawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => toggleDrawer(false)));

  // ── 4. Hero Interactive Phone Demo ─────────────────────────────────────────
  const phoneScreen = document.getElementById('phoneScreen');
  const phoneThemeBtn = document.getElementById('phoneThemeBtn');
  const phoneShell = document.getElementById('phoneShell');
  const pDebt = document.getElementById('pDebt');
  const pCollected = document.getElementById('pCollected');
  const pProfit = document.getElementById('pProfit');
  const pTxList = document.getElementById('pTxList');
  const floatToast = document.getElementById('floatToast');
  const demoBtns = Array.from(document.querySelectorAll('.demo-btn'));
  const pauseBtn = document.getElementById('demoPauseBtn');

  phoneThemeBtn?.addEventListener('click', () => {
    const isDark = phoneScreen.classList.toggle('is-dark');
    phoneThemeBtn.textContent = isDark ? '☀️' : '🌙';
  });

  const DEMO_STATES = {
    credit: {
      debt: '42,800', collected: '18,500', profit: '11,250', pact: 'credit',
      toastTitle: 'بيع آجل مسجّل ✓',
      toastBody: 'تم تسجيل 15,000 على حساب أحمد الصنعاني.',
      tx: [
        { name: 'أحمد الصنعاني', sub: 'بيع آجل • الآن', amt: '+15,000', cls: 'out' },
        { name: 'سالم الحميري', sub: 'دفعة سداد • اليوم', amt: '-8,500', cls: 'in' },
        { name: 'مبيعات الباركود', sub: 'بيع نقدي • اليوم', amt: '+6,400', cls: 'in' },
      ],
    },
    cash: {
      debt: '42,800', collected: '24,900', profit: '13,180', pact: 'cash',
      toastTitle: 'بيع نقدي بالباركود ✓',
      toastBody: 'أُضيفت الفاتورة وخُصمت الكمية من المخزون تلقائياً.',
      tx: [
        { name: 'فاتورة نقدية', sub: 'مسح باركود • الآن', amt: '+6,400', cls: 'in' },
        { name: 'أحمد الصنعاني', sub: 'بيع آجل • اليوم', amt: '+15,000', cls: 'out' },
        { name: 'سالم الحميري', sub: 'دفعة سداد • اليوم', amt: '-8,500', cls: 'in' },
      ],
    },
    pay: {
      debt: '34,300', collected: '27,000', profit: '13,180', pact: 'pay',
      toastTitle: 'تم استلام دفعة سداد ✓',
      toastBody: 'نزل رصيد العميل وتحدّث الإجمالي فوراً.',
      tx: [
        { name: 'سالم الحميري', sub: 'دفعة سداد • الآن', amt: '-8,500', cls: 'in' },
        { name: 'فاتورة نقدية', sub: 'مسح باركود • اليوم', amt: '+6,400', cls: 'in' },
        { name: 'خالد حسن', sub: 'بيع آجل • أمس', amt: '+9,200', cls: 'out' },
      ],
    },
    pdf: {
      debt: '34,300', collected: '27,000', profit: '13,180', pact: 'credit',
      toastTitle: 'كشف حساب PDF جاهز ✓✓',
      toastBody: 'مشاركة مباشرة عبر واتساب لـ أحمد الصنعاني.',
      tx: [
        { name: 'كشف حساب PDF', sub: 'مشاركة واتساب • الآن', amt: 'PDF', cls: 'in' },
        { name: 'سالم الحميري', sub: 'دفعة سداد • اليوم', amt: '-8,500', cls: 'in' },
        { name: 'فاتورة نقدية', sub: 'بيع نقدي • اليوم', amt: '+6,400', cls: 'in' },
      ],
    },
  };

  const demoOrder = ['credit', 'cash', 'pay', 'pdf'];
  let demoIdx = 0;
  let demoPaused = false;

  function applyDemo(key) {
    const st = DEMO_STATES[key];
    if (!st) return;
    pDebt.textContent = st.debt;
    pCollected.textContent = st.collected;
    pProfit.textContent = st.profit;
    document.querySelectorAll('.p-act').forEach((el) => {
      el.classList.toggle('active', el.dataset.pact === st.pact);
    });
    demoBtns.forEach((b) => b.classList.toggle('active', b.dataset.demo === key));
    pTxList.innerHTML = st.tx.map((t) =>
      `<div class="p-tx"><div><strong>${t.name}</strong><span>${t.sub}</span></div><b class="${t.cls}" dir="ltr">${t.amt}</b></div>`
    ).join('');
    if (floatToast) {
      floatToast.innerHTML = `<strong>${st.toastTitle}</strong>${st.toastBody}`;
    }
  }

  demoBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.demo;
      demoIdx = demoOrder.indexOf(k);
      applyDemo(k);
    });
  });

  pauseBtn?.addEventListener('click', () => {
    demoPaused = !demoPaused;
    phoneShell?.classList.toggle('paused', demoPaused);
    pauseBtn.textContent = demoPaused ? 'تشغيل الحركة' : 'إيقاف الحركة';
  });

  setInterval(() => {
    if (demoPaused) return;
    demoIdx = (demoIdx + 1) % demoOrder.length;
    applyDemo(demoOrder[demoIdx]);
  }, 3800);

  // ── 5. Shop & Currency Live Simulator ──────────────────────────────────────
  let activeShop = 'بقالة وسوبر ماركت';
  let activeItem = 'طلب مواد غذائية';
  let activeCur = 'ر.ي';
  let activeSale = '20,000';
  let activePaid = '5,000';
  let activeLeft = '15,000';

  const simShopTitle = document.getElementById('simShopTitle');
  const simItemName = document.getElementById('simItemName');
  const simSale = document.getElementById('simSale');
  const simPaid = document.getElementById('simPaid');
  const simLeft = document.getElementById('simLeft');
  const simWaText = document.getElementById('simWaText');
  const phoneShopLabel = document.getElementById('phoneShopLabel');
  const copyWaBtn = document.getElementById('copyWaBtn');

  function updateSimulator() {
    simShopTitle.textContent = activeShop;
    simItemName.textContent = `${activeItem} (آجل)`;
    simSale.textContent = `+${activeSale} ${activeCur}`;
    simPaid.textContent = `-${activePaid} ${activeCur}`;
    simLeft.textContent = `${activeLeft} ${activeCur}`;
    simWaText.textContent = `مرحباً أستاذ أحمد، نذكّركم بلطف أن الرصيد المتبقي لدى ${activeShop} هو ${activeLeft} ${activeCur}. مرفق كشف حساب PDF بكامل التفاصيل.`;
    if (phoneShopLabel) phoneShopLabel.textContent = `${activeShop} • ${activeCur}`;
  }

  document.querySelectorAll('#shopChips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#shopChips .chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeShop = chip.dataset.shop;
      activeItem = chip.dataset.item;
      updateSimulator();
    });
  });

  document.querySelectorAll('#currencyChips .chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('#currencyChips .chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeCur = chip.dataset.cur;
      activeSale = chip.dataset.sale;
      activePaid = chip.dataset.paid;
      activeLeft = chip.dataset.left;
      updateSimulator();
    });
  });

  copyWaBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(simWaText.textContent.trim());
      copyWaBtn.textContent = '✓ تم النسخ!';
    } catch {
      copyWaBtn.textContent = 'جاهز للنسخ';
    }
    setTimeout(() => { copyWaBtn.textContent = 'نسخ نص التذكير'; }, 1800);
  });

  // ── 6. Interactive Debts Payment Demo ──────────────────────────────────────
  const TOTAL_DEBT = 60000;
  let remainingDebt = 45000;
  const debtAmt = document.getElementById('debtAmt');
  const debtPct = document.getElementById('debtPct');
  const debtBarFill = document.getElementById('debtBarFill');
  const debtStatus = document.getElementById('debtStatus');

  function renderDebt() {
    const paidPct = Math.round(((TOTAL_DEBT - remainingDebt) / TOTAL_DEBT) * 100);
    debtAmt.textContent = remainingDebt === 0 ? 'مسدد بالكامل ✓' : `${remainingDebt.toLocaleString('en-US')} ر.ي`;
    debtAmt.classList.toggle('paid', remainingDebt === 0);
    debtPct.textContent = `${paidPct}%`;
    debtBarFill.style.width = `${paidPct}%`;
  }
  document.getElementById('payDemoBtn')?.addEventListener('click', () => {
    if (remainingDebt > 0) {
      remainingDebt = Math.max(0, remainingDebt - 15000);
      renderDebt();
      debtStatus.textContent = remainingDebt === 0
        ? '✓ تم سداد كامل الدين وتحديث كشف الحساب!'
        : '✓ تم تسجيل دفعة 15,000 ر.ي وتحديث الرصيد فوراً.';
    }
  });
  document.getElementById('remindDemoBtn')?.addEventListener('click', () => {
    debtStatus.textContent = '✓ تم تجهيز رسالة تذكير واتساب لطيفة مع كشف حساب PDF.';
  });
  document.getElementById('resetDebtBtn')?.addEventListener('click', () => {
    remainingDebt = 45000;
    renderDebt();
    debtStatus.textContent = '';
  });

  // ── 7. Security Lock Toggle Demo ───────────────────────────────────────────
  const lockToggleBtn = document.getElementById('lockToggleBtn');
  lockToggleBtn?.addEventListener('click', () => {
    const locked = lockToggleBtn.classList.toggle('locked');
    lockToggleBtn.textContent = locked ? '🔒 التطبيق مقفل بالبصمة' : '🔓 جرّب القفل';
  });

  // ── 8. Tools Tabs ──────────────────────────────────────────────────────────
  document.querySelectorAll('.tool-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      document.querySelectorAll('.tool-tab').forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.tool-panel').forEach((p) => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`tab-${target}`)?.classList.add('active');
    });
  });

  // ── 9. FAQ Accordion ───────────────────────────────────────────────────────
  document.querySelectorAll('.faq-item .faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const body = item.querySelector('.faq-a');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = `${body.scrollHeight + 20}px`;
      }
    });
  });

  // ── 10. Offline Helper Widget ──────────────────────────────────────────────
  const helperFab = document.getElementById('helperFab');
  const helperDialog = document.getElementById('helperDialog');
  const helperClose = document.getElementById('helperClose');
  const helperBody = document.getElementById('helperBody');
  const openHelperInline = document.getElementById('openHelperInline');
  const helperDlBtn = document.getElementById('helperDlBtn');

  const ANSWERS = {
    'كيف أنزّل التطبيق؟': 'اضغط على زر «تنزيل التطبيق» لتحميل ملف الأندرويد (30.6 MB)، ثم افتحه ووافق على التثبيت خلال ثوانٍ!',
    'هل فيه تجربة مجانية؟': 'نعم! تجربة مجانية كاملة لمدة 14 يوماً لكل المميزات، وبعدها باقات مرنة (6 أشهر أو سنة كاملة).',
    'كم عملة يدعم؟': 'يدعم ورّد 10 عملات: ريال يمني، ريال سعودي، دولار أمريكي، درهم إماراتي، دينار كويتي، بحريني، قطري، عُماني، أردني، وجنيه مصري.',
    'هل بياناتي آمنة؟': 'بالتأكيد: قفل بالبصمة، نسخ احتياطي واستعادة، وتصدير كشوفات PDF و CSV متى شئت.',
  };

  const openHelper = () => helperDialog?.classList.add('open');
  const closeHelper = () => helperDialog?.classList.remove('open');
  helperFab?.addEventListener('click', () => helperDialog?.classList.toggle('open'));
  openHelperInline?.addEventListener('click', openHelper);
  helperClose?.addEventListener('click', closeHelper);
  helperDlBtn?.addEventListener('click', closeHelper);

  document.querySelectorAll('.helper-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.q;
      const u = document.createElement('div');
      u.className = 'h-msg user';
      u.textContent = q;
      helperBody.appendChild(u);

      const b = document.createElement('div');
      b.className = 'h-msg bot';
      b.textContent = ANSWERS[q] || 'يمكنك التواصل معنا مباشرة على واتساب 776 747 771.';
      helperBody.appendChild(b);
      helperBody.scrollTop = helperBody.scrollHeight;
    });
  });
});
