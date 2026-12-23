// ════════════════════════════════════════════
// 🍫 CHOCOLANDO — Main JavaScript
// ════════════════════════════════════════════

// ── Default Products Data ──
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "داكنة بلجيكية 85%",
    category: "dark",
    price: 55,
    rating: 4.9,
    reviews: 342,
    description: "أجود شوكولاتة داكنة بنسبة 85% كاكاو مستوردة من مزارع بلجيكا المختارة",
    badge: "الأكثر مبيعاً",
    badgeType: "badge-gold",
    image: "images/dark_choco.jpg",
    emoji: "🍫"
  },
  {
    id: 2,
    name: "تراف حليب كراميل",
    category: "milk",
    price: 65,
    rating: 4.8,
    reviews: 218,
    description: "كريمة تروفل بالحليب مع قلب كراميل ذهبي — ذوب في الفم",
    badge: "جديد",
    badgeType: "badge-new",
    image: "images/milk_choco.jpg",
    emoji: "🍬"
  },
  {
    id: 3,
    name: "شوكولاتة بيضاء فانيليا",
    category: "white",
    price: 48,
    rating: 4.7,
    reviews: 156,
    description: "شوكولاتة بيضاء ناعمة مع لمسة فانيليا وتوت عفريت جفف",
    badge: null,
    badgeType: null,
    image: null,
    emoji: "⬜"
  },
  {
    id: 4,
    name: "داكنة بالبندق الكامل",
    category: "nuts",
    price: 72,
    rating: 4.9,
    reviews: 289,
    description: "قطعة شوكولاتة داكنة غنية محشوة ببندق كامل مشوي باللون الذهبي",
    badge: "الأكثر مبيعاً",
    badgeType: "badge-gold",
    image: "images/nut_choco.jpg",
    emoji: "🌰"
  },
  {
    id: 5,
    name: "صندوق هدايا ملكي",
    category: "gift",
    price: 145,
    rating: 5.0,
    reviews: 94,
    description: "صندوق هدايا فاخر يحتوي على 24 قطعة مختارة من أجود أنواع الشوكولاتة",
    badge: "حصري",
    badgeType: "badge-red",
    image: "images/gift_box.jpg",
    emoji: "🎁"
  },
  {
    id: 6,
    name: "مجموعة الذواقين الخاصة",
    category: "special",
    price: 199,
    rating: 5.0,
    reviews: 47,
    description: "تشكيلة حصرية من 36 قطعة شوكولاتة يدوية بنكهات عالمية نادرة",
    badge: "VIP",
    badgeType: "badge-red",
    image: null,
    emoji: "❤️"
  },
  {
    id: 7,
    name: "داكنة بالفلفل الحار",
    category: "dark",
    price: 58,
    rating: 4.6,
    reviews: 88,
    description: "مزيج جريء من الشوكولاتة الداكنة مع لمسة فلفل حار مكسيكي — للمغامرين فقط!",
    badge: "جديد",
    badgeType: "badge-new",
    image: "images/dark_choco.jpg",
    emoji: "🌶️"
  },
  {
    id: 8,
    name: "لوح حليب بالراحة التركية",
    category: "milk",
    price: 42,
    rating: 4.7,
    reviews: 134,
    description: "شوكولاتة بالحليب الناعمة مع قطع من الراحة التركية بماء الورد",
    badge: null,
    badgeType: null,
    image: "images/milk_choco.jpg",
    emoji: "🍬"
  },
  {
    id: 9,
    name: "بيضاء بالتوت البري",
    category: "white",
    price: 52,
    rating: 4.8,
    reviews: 101,
    description: "شوكولاتة بيضاء فاخرة مع قطع توت بري مجفف وزبدة الكاكاو",
    badge: null,
    badgeType: null,
    image: null,
    emoji: "🫐"
  },
  {
    id: 10,
    name: "ترافل اللوز والقشطة",
    category: "nuts",
    price: 68,
    rating: 4.9,
    reviews: 176,
    description: "كرات ترافل ناعمة محشوة بكريمة اللوز مع قشرة شوكولاتة داكنة مقرمشة",
    badge: "مميز",
    badgeType: "badge-gold",
    image: "images/nut_choco.jpg",
    emoji: "🌰"
  },
  {
    id: 11,
    name: "طقم العروس الفاخر",
    category: "gift",
    price: 250,
    rating: 5.0,
    reviews: 32,
    description: "طقم هدايا عروس فاخر بعلبة مخملية ذهبية مع 48 قطعة شوكولاتة مختارة",
    badge: "حصري",
    badgeType: "badge-red",
    image: "images/gift_box.jpg",
    emoji: "💍"
  },
  {
    id: 12,
    name: "مجموعة النكهات العالمية",
    category: "special",
    price: 120,
    rating: 4.8,
    reviews: 63,
    description: "رحلة عالمية في عالم الشوكولاتة — نكهات من بلجيكا، سويسرا، فرنسا وإيطاليا",
    badge: "نادر",
    badgeType: "badge-gold",
    image: null,
    emoji: "🌍"
  }
];

// ── State ──
let products    = [];
let cart        = [];
let wishlist    = new Set();
let activeFilter = 'all';

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  loadData();
  loadCart();
  renderProducts();
  setupNavbar();
  setupCart();
  setupFilters();
  setupScrollEffects();
  createParticles();
  animateCounters();
  applyAdminContent();
});

// ── Load Data from localStorage or defaults ──
function loadData() {
  const stored = localStorage.getItem('chocolando_products');
  products = stored ? JSON.parse(stored) : JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
}

// ── Apply Admin Customizations ──
function applyAdminContent() {
  const content = JSON.parse(localStorage.getItem('chocolando_content') || '{}');
  if (content.heroTitle)    document.getElementById('heroTitle').innerHTML    = content.heroTitle;
  if (content.heroSubtitle) document.getElementById('heroSubtitle').textContent = content.heroSubtitle;
  if (content.sectionTitle) document.getElementById('sectionTitle').textContent = content.sectionTitle;
  if (content.sectionSubtitle) document.getElementById('sectionSubtitle').textContent = content.sectionSubtitle;
}

// ── Render Products ──
function renderProducts(filter = 'all') {
  const grid = document.getElementById('productsGrid');
  const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);
  if (!filtered.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-muted);">
      <div style="font-size:4rem;margin-bottom:16px;">🔍</div>
      <p>لا توجد منتجات في هذا القسم</p>
    </div>`;
    return;
  }
  grid.innerHTML = filtered.map(p => createProductCard(p)).join('');
  // Animate reveal
  grid.querySelectorAll('.product-card').forEach((el, i) => {
    el.style.animationDelay = `${i * 0.07}s`;
    el.classList.add('fade-card');
  });
}

// ── Create Product Card HTML ──
function createProductCard(p) {
  const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
  const inWishlist = wishlist.has(p.id);
  const imgContent = p.image
    ? `<img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" /><div class="product-img-placeholder" style="display:none;background:linear-gradient(135deg,var(--brown-rich),var(--brown-dark))">${p.emoji||'🍫'}</div>`
    : `<div class="product-img-placeholder" style="background:linear-gradient(135deg,var(--brown-rich),var(--brown-dark))">${p.emoji||'🍫'}</div>`;

  return `
  <div class="product-card reveal" data-id="${p.id}">
    <div class="product-img-wrap">
      ${imgContent}
      ${p.badge ? `<div class="product-badge"><span class="badge ${p.badgeType}">${p.badge}</span></div>` : ''}
      <div class="product-overlay">
        <button class="btn-overlay" onclick="toggleWishlist(${p.id})" title="المفضلة" aria-label="أضف للمفضلة" id="wish-${p.id}">
          ${inWishlist ? '❤️' : '🤍'}
        </button>
        <button class="btn-overlay" onclick="quickView(${p.id})" title="عرض سريع" aria-label="عرض سريع">👁️</button>
        <button class="btn-overlay" onclick="addToCart(${p.id})" title="أضف للسلة" aria-label="أضف للسلة">🛒</button>
      </div>
    </div>
    <div class="product-info">
      <div class="product-category">${getCategoryName(p.category)}</div>
      <h3 class="product-name">${p.name}</h3>
      <p class="product-desc">${p.description}</p>
      <div class="product-rating">
        <span class="stars">${stars}</span>
        <span>${p.rating} (${p.reviews})</span>
      </div>
      <div class="product-footer" style="margin-top:14px;">
        <div class="product-price">${p.price}<span> ريال</span></div>
        <button class="btn-add-cart" id="cart-btn-${p.id}" onclick="addToCart(${p.id})">
          + أضف للسلة
        </button>
      </div>
    </div>
  </div>`;
}

// ── Category Name ──
function getCategoryName(cat) {
  const map = { dark:'شوكولاتة داكنة', milk:'بالحليب', white:'بيضاء', nuts:'بالمكسرات', gift:'هدايا', special:'خاصة' };
  return map[cat] || cat;
}

// ── Filter Products ──
function setupFilters() {
  document.getElementById('filterContainer').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderProducts(activeFilter);
    observeReveal();
  });
}

function filterProducts(filter) {
  document.querySelector(`[data-filter="${filter}"]`)?.click();
  document.getElementById('categories').scrollIntoView({ behavior: 'smooth' });
}
window.filterProducts = filterProducts;

// ── Cart ──
function loadCart() {
  const stored = localStorage.getItem('chocolando_cart');
  cart = stored ? JSON.parse(stored) : [];
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('chocolando_cart', JSON.stringify(cart));
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  saveCart();
  updateCartUI();
  renderCartItems();
  showToast(`✅ تمت إضافة "${product.name}" للسلة!`, 'success');

  // Button feedback
  const btn = document.getElementById(`cart-btn-${id}`);
  if (btn) {
    btn.classList.add('added');
    btn.textContent = '✓ أُضيف!';
    setTimeout(() => {
      btn.classList.remove('added');
      btn.textContent = '+ أضف للسلة';
    }, 2000);
  }
}
window.addToCart = addToCart;

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
}
window.removeFromCart = removeFromCart;

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart();
  updateCartUI();
  renderCartItems();
}
window.changeQty = changeQty;

function updateCartUI() {
  const total = cart.reduce((s, i) => s + i.qty, 0);
  const countEl = document.getElementById('cartCount');
  countEl.textContent = total;
  countEl.classList.toggle('visible', total > 0);
  const price = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const totalEl = document.getElementById('cartTotal');
  if (totalEl) totalEl.textContent = `${price} ريال`;
  const footer = document.getElementById('cartFooter');
  if (footer) footer.style.display = cart.length ? '' : 'none';
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  if (!cart.length) {
    container.innerHTML = `<div class="cart-empty">
      <div class="empty-icon">🛒</div>
      <p>سلتك فارغة حتى الآن!</p>
      <p style="font-size:0.85rem;margin-top:8px;">أضف بعض الشوكولاتة اللذيذة 🍫</p>
    </div>`;
    return;
  }
  container.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-img">
        ${item.image
          ? `<img src="${item.image}" alt="${item.name}" onerror="this.style.display='none';this.parentElement.style.display='flex';this.parentElement.style.alignItems='center';this.parentElement.style.justifyContent='center';this.parentElement.innerHTML='<span style=font-size:2rem>${item.emoji||'🍫'}</span>'" />`
          : `<span style="font-size:2rem;display:flex;align-items:center;justify-content:center;height:100%">${item.emoji||'🍫'}</span>`
        }
      </div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-price">${item.price * item.qty} ريال</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="changeQty(${item.id},-1)" aria-label="تقليل">−</button>
          <span class="qty-num">${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id},1)" aria-label="زيادة">+</button>
        </div>
      </div>
      <button class="btn-remove" onclick="removeFromCart(${item.id})" aria-label="حذف">🗑️</button>
    </div>
  `).join('');
}

// ── Cart Sidebar Toggle ──
function setupCart() {
  const toggle  = document.getElementById('cartToggle');
  const overlay = document.getElementById('cartOverlay');
  const sidebar = document.getElementById('cartSidebar');
  const close   = document.getElementById('closeCart');

  const openCart = () => {
    overlay.classList.add('open');
    sidebar.classList.add('open');
    renderCartItems();
    document.body.style.overflow = 'hidden';
  };

  const closeCartFn = () => {
    overlay.classList.remove('open');
    sidebar.classList.remove('open');
    document.body.style.overflow = '';
  };

  toggle.addEventListener('click', openCart);
  overlay.addEventListener('click', closeCartFn);
  close.addEventListener('click', closeCartFn);
}

// ── Wishlist ──
function toggleWishlist(id) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    showToast('💔 تم الحذف من المفضلة', '');
  } else {
    wishlist.add(id);
    showToast('❤️ تمت الإضافة للمفضلة!', 'success');
  }
  const btn = document.getElementById(`wish-${id}`);
  if (btn) btn.textContent = wishlist.has(id) ? '❤️' : '🤍';
}
window.toggleWishlist = toggleWishlist;

// ── Quick View ──
function quickView(id) {
  const p = products.find(pr => pr.id === id);
  if (!p) return;
  const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
  const modal = document.createElement('div');
  modal.id = 'quickViewModal';
  modal.style.cssText = `
    position:fixed;inset:0;background:rgba(0,0,0,0.85);z-index:3000;
    display:flex;align-items:center;justify-content:center;
    padding:20px;backdrop-filter:blur(10px);animation:fadeIn .3s ease;
  `;
  modal.innerHTML = `
    <div style="
      background:var(--brown-dark);border:1px solid var(--glass-border);
      border-radius:var(--radius-lg);max-width:600px;width:100%;
      overflow:hidden;box-shadow:var(--shadow-deep);
    ">
      <div style="position:relative;height:280px;overflow:hidden;">
        ${p.image
          ? `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none';document.getElementById('qv-emoji').style.display='flex'" /><div id="qv-emoji" style="display:none;width:100%;height:100%;align-items:center;justify-content:center;font-size:8rem;background:linear-gradient(135deg,var(--brown-rich),var(--brown-dark))">${p.emoji||'🍫'}</div>`
          : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:8rem;background:linear-gradient(135deg,var(--brown-rich),var(--brown-dark))">${p.emoji||'🍫'}</div>`
        }
        <button onclick="document.getElementById('quickViewModal').remove()" style="
          position:absolute;top:16px;right:16px;background:rgba(0,0,0,0.5);
          color:#fff;width:36px;height:36px;border-radius:50%;font-size:1rem;
          border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;
        ">✕</button>
        ${p.badge ? `<div style="position:absolute;bottom:16px;right:16px;"><span class="badge ${p.badgeType}">${p.badge}</span></div>` : ''}
      </div>
      <div style="padding:28px;">
        <div style="color:var(--gold);font-size:.8rem;font-weight:700;letter-spacing:1px;margin-bottom:8px;">${getCategoryName(p.category)}</div>
        <h3 style="font-family:'Playfair Display',serif;font-size:1.6rem;color:var(--cream);margin-bottom:10px;">${p.name}</h3>
        <div style="color:var(--text-muted);margin-bottom:16px;">${p.description}</div>
        <div style="color:var(--gold);font-size:.9rem;margin-bottom:20px;">${stars} ${p.rating} (${p.reviews} تقييم)</div>
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="font-family:'Playfair Display',serif;font-size:2rem;color:var(--gold);font-weight:700;">${p.price} <small style="font-size:.9rem;color:var(--text-muted);">ريال</small></span>
          <button onclick="addToCart(${p.id});document.getElementById('quickViewModal').remove();" class="btn-primary" style="padding:12px 28px;">+ أضف للسلة</button>
        </div>
      </div>
    </div>
  `;
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });
  document.body.appendChild(modal);
}
window.quickView = quickView;

// ── Navbar ──
function setupNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
    document.getElementById('scrollTop').classList.toggle('visible', window.scrollY > 400);
    updateActiveNav();
  });

  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  document.getElementById('scrollTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function updateActiveNav() {
  const sections = ['hero','categories','about','testimonials','newsletter'];
  const scrollY = window.scrollY + 100;
  let active = 'hero';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && el.offsetTop <= scrollY) active = id;
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${active}`);
  });
}

// ── Scroll Reveal ──
function setupScrollEffects() {
  observeReveal();
  window.addEventListener('scroll', observeReveal);
}

function observeReveal() {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      el.classList.add('visible');
    }
  });
}

// ── Animated Counters ──
function animateCounters() {
  const counters = document.querySelectorAll('.stat-num[data-target]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el    = entry.target;
      const target = parseInt(el.dataset.target, 10);
      const duration = 2000;
      const step   = target / (duration / 16);
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current).toLocaleString('ar');
        if (current >= target) clearInterval(timer);
      }, 16);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

// ── Particles ──
function createParticles() {
  const container = document.getElementById('particles');
  const emojis = ['🍫','✦','✧','◆','◇'];
  for (let i = 0; i < 15; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 20 + 10;
    p.style.cssText = `
      width:${size}px;height:${size}px;
      left:${Math.random()*100}%;
      background:rgba(212,168,87,${Math.random()*0.15+0.05});
      animation-duration:${Math.random()*15+10}s;
      animation-delay:${Math.random()*10}s;
      font-size:${size}px;
      display:flex;align-items:center;justify-content:center;
    `;
    p.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    p.style.background = 'none';
    container.appendChild(p);
  }
}

// ── Toast Notifications ──
function showToast(msg, type = '') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px) scale(0.9)';
    toast.style.transition = 'all .3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
window.showToast = showToast;

// ── Newsletter ──
function handleNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('newsletterEmail').value;
  if (email) {
    showToast(`✅ تم تسجيل ${email} في قائمتنا البريدية!`, 'success');
    e.target.reset();
  }
}
window.handleNewsletter = handleNewsletter;

// ── Product card fade-in CSS inject ──
const style = document.createElement('style');
style.textContent = `
  .fade-card {
    animation: fadeIn .5s ease both;
  }
`;
document.head.appendChild(style);
