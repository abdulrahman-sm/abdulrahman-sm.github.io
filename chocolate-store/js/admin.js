// ════════════════════════════════════════════════════
// 🛠️ NaNa Corner (@nana_cornerr) — Admin Panel JS
// ════════════════════════════════════════════════════

const PRODUCTS_STORAGE_KEY = 'nana_corner_products_v4';
const CONTENT_STORAGE_KEY = 'nana_corner_content';
const CART_STORAGE_KEY = 'nana_corner_cart_v4';
const REELS_STORAGE_KEY = 'nana_corner_reels_v4';

const DEFAULT_PRODUCTS = [
  { id: 1,  name: 'برج شوكولاتة بلجيكية 4 طبقات', category: 'trays',   price: 0, priceLabel: 'السعر حسب الحجم',   description: 'أربع طبقات من الشوكولاتة البيضاء وبالحليب ملفوفة بشرائط NaNa الفاخرة مع توبر أكريليك محفور بالأسماء والتاريخ.', badge: 'الأكثر طلباً', badgeType: 'badge-gold',  image: 'images/ig/tray_fatima_hussein.jpg', emoji: '👑' },
  { id: 2,  name: 'بوفيه السويت الليلاك الملكي',   category: 'buffet',  price: 0, priceLabel: 'السعر حسب الطلب',   description: 'تنسيق بوفيه سويت متكامل بألوان الليلاك واللافندر على ستاندات بيضاء متدرجة وأهرامات ترافل وورود فاخرة.', badge: 'ريلز مميز',   badgeType: 'badge-mauve', image: 'images/ig/buffet_lilac.jpg',        emoji: '💜' },
  { id: 3,  name: 'بوفيه السويت الأحمر المخملي',   category: 'buffet',  price: 0, priceLabel: 'السعر حسب الطلب',   description: 'تصميم جريء وفاخر باللون الأحمر الملكي مع قواعد ذهبية وتنسيق ورد طبيعي يبهر ضيوفك في القاعة.', badge: 'حصري',        badgeType: 'badge-red',   image: 'images/ig/buffet_red.jpg',          emoji: '❤️' },
  { id: 4,  name: 'صينية أفراح باسم العائلة (طبقتين)', category: 'trays', price: 0, priceLabel: 'السعر حسب الحجم', description: 'صينية شوكولاتة بلجيكية دائرية بطبقتين مع قاعدة مزمومة وشعار NaNa وتوبر ذهبي باسم العائلة أو العرسان.', badge: 'تصميم خاص',   badgeType: 'badge-gold',  image: 'images/ig/tray_alobaidi.jpg',       emoji: '✨' },
  { id: 5,  name: 'طقم صينيتين متناغم للعرسان',    category: 'trays',   price: 0, priceLabel: 'السعر حسب الطلب',   description: 'تنسيق متكامل لصينيتين متناسقتين مع ستائر الطاولة وثيم القاعة لحضور استثنائي في استقبال الأفراح.', badge: 'جديد',        badgeType: 'badge-new',   image: 'images/ig/tray_red_drape.jpg',      emoji: '🎀' },
  { id: 6,  name: 'صينية براوني وترافل فاخرة (3 طبقات)', category: 'trays', price: 0, priceLabel: 'السعر حسب الحجم', description: 'مزيج شهي من مربعات الشوكولاتة الفاخرة والترافل الأبيض مرتبة بأناقة عالية مع تقديم طاقم NaNa الرسمي.', badge: 'مميز',        badgeType: 'badge-mauve', image: 'images/ig/tray_brownie_tiered.jpg', emoji: '🍫' },
  { id: 7,  name: 'بار المشروبات المتكامل للمناسبات', category: 'drinks', price: 0, priceLabel: 'السعر حسب العدد', description: 'تجهيز بار مشروبات عصري بموزعات أنيقة، زجاجات سيروب طبيعية ملونة، ثلج وفواكه طازجة مع فريق التقديم.', badge: 'الأكثر طلباً', badgeType: 'badge-gold',  image: 'images/ig/drinks_bar_setup.jpg',    emoji: '🍹' },
  { id: 8,  name: 'ضيافة موكتيل التوت الأحمر',     category: 'drinks',  price: 0, priceLabel: 'ضمن باقة البار',    description: 'كؤوس كريستال فاخرة بموكتيل التوت المنعش تُقدّم على صواني أكريليك بيضاء مع وردة طبيعية وبطاقة NaNa Corner.', badge: 'منعش',        badgeType: 'badge-red',   image: 'images/ig/drinks_red_mocktail.jpg', emoji: '🍓' },
  { id: 9,  name: 'ضيافة موكتيل البلو لاجون',      category: 'drinks',  price: 0, priceLabel: 'ضمن باقة البار',    description: 'مشروب أزرق متلألئ بنكهة استوائية منعشة يضيف لمسة بصرية فاخرة لاستقبال الضيوف والسهرات.', badge: 'جديد',        badgeType: 'badge-new',   image: 'images/ig/drinks_blue_mocktail.jpg',emoji: '💎' },
  { id: 10, name: 'أكواب حلى البستاشيو والكريمة', category: 'dates', price: 0, priceLabel: 'السعر حسب العدد', description: 'أكواب حلى الفستق والكريمة الفاخرة للاستقبال والتوزيعات.', badge: 'الأكثر طلباً', badgeType: 'badge-gold', image: 'images/ig/ig_pack_1.jpg', emoji: '🌿' },
  { id: 11, name: 'ثيم اللؤلؤ والأصداف الكحلي', category: 'gifts', price: 0, priceLabel: 'السعر حسب الطلب', description: 'تصميم بحري ملكي باللون الكحلي والأبيض واللؤلؤ (نشوان & روان).', badge: 'حصري 2026', badgeType: 'badge-mauve', image: 'images/ig/ig_pearl_2.jpg', emoji: '🦪' },
  { id: 12, name: 'ستاند شوكولاتة الزهور — آل الشرهان', category: 'classic', price: 0, priceLabel: 'السعر حسب الحجم', description: 'تشكيلة شوكولاتة بلجيكية بنية وبيضاء متعددة الارتفاعات بورد طبيعي.', badge: 'فاخر', badgeType: 'badge-gold', image: 'images/ig/ig_brownie_2.jpg', emoji: '🍫' }
];

const DEFAULT_REELS = [
  { id: 'reel-1', title: 'بوفيه السويت الليلاك', desc: 'أجواء حالمة بألوان الليلاك واللافندر مع أبراج الشوكولاتة والترافل الفاخرة.', tag: 'Sweet Buffet Reel', poster: 'images/ig/buffet_lilac.jpg', localVideo: '', igUrl: 'https://www.instagram.com/nana_cornerr/reel/DNTvYf_oz6e/' },
  { id: 'reel-2', title: 'بوفيه السويت الأحمر الملكي', desc: 'تنسيق فاخر بالأحمر القاني والذهبي لسهرات وأفراح لا تُنسى.', tag: 'Royal Red Reel', poster: 'images/ig/buffet_red.jpg', localVideo: '', igUrl: 'https://www.instagram.com/nana_cornerr/reel/DadubmjMiNz/' },
  { id: 'reel-3', title: 'إطلالة القاعة والمناسبات الكبرى', desc: 'تعاون وتنسيق متكامل في أرقى قاعات الأفراح والمناسبات في صنعاء.', tag: 'Event Showcase', poster: 'images/ig/hall_purple.jpg', localVideo: '', igUrl: 'https://www.instagram.com/shatha_mohammed_photographer/reel/DTI7CNtCLjG/' }
];

const CATEGORY_MAP = {
  trays:   { label: 'صواني أعراس',       emoji: '👑' },
  buffet:  { label: 'بوفيه سويت',        emoji: '🎂' },
  drinks:  { label: 'بار مشروبات',       emoji: '🍹' },
  dates:   { label: 'تمور محشية',        emoji: '🌴' },
  gifts:   { label: 'هدايا ومناسبات',    emoji: '🎁' },
  classic: { label: 'شوكولاتة كلاسيكية', emoji: '🍫' }
};

let products = [];
let reels = [];
let deleteTargetId = null;

document.addEventListener('DOMContentLoaded', () => {
  loadData();
  renderProductsTable();
  renderReelsAdmin();
  renderDashRecent();
  renderCategories();
  loadContentFields();
  updateDashStats();

  document.getElementById('productModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
  });
  document.getElementById('reelModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeReelModal();
  });
  document.getElementById('deleteModal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeDeleteModal();
  });
});

function loadData() {
  try {
    const p = localStorage.getItem(PRODUCTS_STORAGE_KEY);
    products = p ? JSON.parse(p) : JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  } catch { products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)); }

  try {
    const r = localStorage.getItem(REELS_STORAGE_KEY);
    reels = r ? JSON.parse(r) : JSON.parse(JSON.stringify(DEFAULT_REELS));
  } catch { reels = JSON.parse(JSON.stringify(DEFAULT_REELS)); }
}

function saveProducts() { localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products)); }
function saveReels() { localStorage.setItem(REELS_STORAGE_KEY, JSON.stringify(reels)); }

function switchTab(tabName, el) {
  document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
  document.querySelectorAll('.sidebar-nav-item').forEach((i) => i.classList.remove('active'));
  document.getElementById(`tab-${tabName}`)?.classList.add('active');
  el?.classList.add('active');

  const titles = {
    dashboard: '📊 لوحة التحكم',
    products:  '🍫 إدارة التشكيلات والمنتجات',
    reels:     '🎬 إدارة الفيديوهات والريلز',
    content:   '✏️ تعديل نصوص الصفحة الرئيسية',
    categories:'📂 أقسام NaNa Corner',
    settings:  '⚙️ إعدادات البيانات'
  };
  document.getElementById('topbarTitle').textContent = titles[tabName] || '';
  if (tabName === 'products') renderProductsTable();
  if (tabName === 'reels') renderReelsAdmin();
  if (tabName === 'dashboard') { renderDashRecent(); updateDashStats(); }
  if (tabName === 'categories') renderCategories();
}
window.switchTab = switchTab;

function updateDashStats() {
  const sp = document.getElementById('stat-products');
  const sr = document.getElementById('stat-reels');
  if (sp) sp.textContent = products.length;
  if (sr) sr.textContent = reels.length;
}

function renderProductsTable() {
  const tbody = document.getElementById('productsTableBody');
  if (!tbody) return;
  if (!products.length) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:40px;color:var(--text-muted);">لا توجد تشكيلات حالياً</td></tr>`;
    return;
  }
  tbody.innerHTML = products.map((p) => `
    <tr>
      <td>
        <div class="td-product">
          <div class="product-thumb">
            ${p.image ? `<img src="${p.image}" alt="${p.name}" />` : `<span>${p.emoji || '🍫'}</span>`}
          </div>
          <div>
            <div class="td-name">${p.name}</div>
            <div class="td-cat">${(p.description || '').substring(0, 48)}...</div>
          </div>
        </div>
      </td>
      <td><span class="badge">${CATEGORY_MAP[p.category]?.label || p.category}</span></td>
      <td class="td-price">${Number(p.price) > 0 ? `${p.price} ر.ي` : (p.priceLabel || 'حسب الطلب')}</td>
      <td>${p.badge ? `<span class="badge" style="background:rgba(185,127,161,0.22);color:var(--mauve-light);">${p.badge}</span>` : '—'}</td>
      <td>
        <div class="td-actions">
          <button class="action-btn action-edit" onclick="openEditModal(${p.id})" title="تعديل">✏️</button>
          <button class="action-btn action-delete" onclick="openDeleteModal(${p.id})" title="حذف">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function renderDashRecent() {
  const el = document.getElementById('dashRecentProducts');
  if (!el) return;
  const recent = [...products].slice(-5).reverse();
  el.innerHTML = `<div style="display:grid;gap:12px;">` + recent.map((p) => `
    <div style="display:flex;align-items:center;gap:14px;padding:12px;background:rgba(255,255,255,0.03);border-radius:12px;border:1px solid var(--glass-border);">
      <div style="width:46px;height:46px;border-radius:10px;overflow:hidden;background:var(--brown-mid);display:flex;align-items:center;justify-content:center;flex-shrink:0;">
        ${p.image ? `<img src="${p.image}" style="width:100%;height:100%;object-fit:cover;" />` : (p.emoji || '🍫')}
      </div>
      <div style="flex:1;">
        <div style="font-weight:700;color:var(--cream);font-size:.92rem;">${p.name}</div>
        <div style="font-size:.8rem;color:var(--text-muted);">${CATEGORY_MAP[p.category]?.label || p.category} • ${Number(p.price) > 0 ? `${p.price} ر.ي` : (p.priceLabel || 'حسب الطلب')}</div>
      </div>
      <button class="btn btn-outline" style="font-size:.8rem;padding:6px 14px;" onclick="openEditModal(${p.id})">تعديل</button>
    </div>
  `).join('') + `</div>`;
}

function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  if (!grid) return;
  grid.innerHTML = Object.entries(CATEGORY_MAP).map(([id, info]) => {
    const count = products.filter((p) => p.category === id).length;
    return `
      <div style="background:rgba(255,255,255,0.04);border:1px solid var(--glass-border);border-radius:14px;padding:22px;text-align:center;">
        <div style="font-size:2.4rem;margin-bottom:8px;">${info.emoji}</div>
        <div style="font-weight:700;color:var(--cream);margin-bottom:4px;">${info.label}</div>
        <div style="font-size:.86rem;color:var(--gold);">${count} تشكيلة</div>
      </div>`;
  }).join('');
}

// ── Product CRUD ──
function openAddModal() {
  document.getElementById('modalTitle').textContent = '＋ إضافة تشكيلة جديدة';
  document.getElementById('editProductId').value = '';
  ['pName','pPriceLabel','pDesc','pBadge','pImageUrl','pImageData'].forEach((id) => { document.getElementById(id).value = ''; });
  document.getElementById('pPrice').value = '0';
  document.getElementById('pCategory').value = 'trays';
  document.getElementById('pBadgeType').value = 'badge-gold';
  document.getElementById('imagePreviewEl').style.display = 'none';
  document.getElementById('productModal').classList.add('open');
}
window.openAddModal = openAddModal;

function openEditModal(id) {
  const p = products.find((pr) => Number(pr.id) === Number(id));
  if (!p) return;
  document.getElementById('modalTitle').textContent = '✏️ تعديل التشكيلة';
  document.getElementById('editProductId').value = p.id;
  document.getElementById('pName').value = p.name || '';
  document.getElementById('pCategory').value = p.category || 'trays';
  document.getElementById('pPrice').value = p.price || 0;
  document.getElementById('pPriceLabel').value = p.priceLabel || '';
  document.getElementById('pDesc').value = p.description || '';
  document.getElementById('pBadge').value = p.badge || '';
  document.getElementById('pBadgeType').value = p.badgeType || 'badge-gold';
  document.getElementById('pImageUrl').value = p.image && !p.image.startsWith('data:') ? p.image : '';
  document.getElementById('pImageData').value = p.image && p.image.startsWith('data:') ? p.image : '';
  const prev = document.getElementById('imagePreviewEl');
  if (p.image) { prev.src = p.image; prev.style.display = 'block'; } else { prev.style.display = 'none'; }
  document.getElementById('productModal').classList.add('open');
}
window.openEditModal = openEditModal;

function closeModal() { document.getElementById('productModal').classList.remove('open'); }
window.closeModal = closeModal;

function saveProduct() {
  const name = document.getElementById('pName').value.trim();
  if (!name) { adminToast('⚠️ يرجى كتابة اسم التشكيلة', 'error'); return; }
  const editId = document.getElementById('editProductId').value;
  const imgData = document.getElementById('pImageData').value;
  const imgUrl = document.getElementById('pImageUrl').value.trim();
  const data = {
    name,
    category: document.getElementById('pCategory').value,
    price: parseFloat(document.getElementById('pPrice').value) || 0,
    priceLabel: document.getElementById('pPriceLabel').value.trim() || 'السعر حسب الطلب',
    description: document.getElementById('pDesc').value.trim(),
    badge: document.getElementById('pBadge').value.trim() || null,
    badgeType: document.getElementById('pBadgeType').value,
    image: imgData || imgUrl || 'images/ig/logo.jpg',
    emoji: CATEGORY_MAP[document.getElementById('pCategory').value]?.emoji || '🍫'
  };

  if (editId) {
    const idx = products.findIndex((p) => Number(p.id) === Number(editId));
    if (idx !== -1) products[idx] = { ...products[idx], ...data };
    adminToast('✅ تم تحديث التشكيلة بنجاح', 'success');
  } else {
    const newId = products.length ? Math.max(...products.map((p) => Number(p.id))) + 1 : 1;
    products.push({ id: newId, ...data });
    adminToast('✅ تمت إضافة التشكيلة بنجاح', 'success');
  }
  saveProducts();
  closeModal();
  renderProductsTable();
  renderDashRecent();
  updateDashStats();
}
window.saveProduct = saveProduct;

function openDeleteModal(id) { deleteTargetId = id; document.getElementById('deleteModal').classList.add('open'); }
window.openDeleteModal = openDeleteModal;
function closeDeleteModal() { deleteTargetId = null; document.getElementById('deleteModal').classList.remove('open'); }
window.closeDeleteModal = closeDeleteModal;
function confirmDelete() {
  if (deleteTargetId === null) return;
  products = products.filter((p) => Number(p.id) !== Number(deleteTargetId));
  saveProducts();
  closeDeleteModal();
  renderProductsTable();
  renderDashRecent();
  updateDashStats();
  adminToast('🗑️ تم حذف التشكيلة', 'success');
}
window.confirmDelete = confirmDelete;

function previewImage(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const prev = document.getElementById('imagePreviewEl');
    prev.src = e.target.result;
    prev.style.display = 'block';
    document.getElementById('pImageData').value = e.target.result;
  };
  reader.readAsDataURL(file);
}
window.previewImage = previewImage;

// ── Reels CRUD ──
function renderReelsAdmin() {
  const grid = document.getElementById('reelsAdminGrid');
  if (!grid) return;
  grid.innerHTML = reels.map((r, idx) => `
    <div style="background:rgba(255,255,255,0.04);border:1px solid var(--glass-border);border-radius:16px;overflow:hidden;">
      <img src="${r.poster}" alt="${r.title}" style="width:100%;aspect-ratio:16/10;object-fit:cover;" />
      <div style="padding:14px;">
        <div style="font-weight:700;color:var(--cream);margin-bottom:4px;">${r.title}</div>
        <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:12px;">${r.localVideo || 'رابط إنستجرام'}</div>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-outline" style="flex:1;padding:7px;" onclick="openReelModal(${idx})">تعديل</button>
          <button class="btn btn-danger" style="padding:7px 12px;" onclick="deleteReel(${idx})">🗑️</button>
        </div>
      </div>
    </div>
  `).join('');
}

function openReelModal(idx = null) {
  document.getElementById('editReelIdx').value = idx === null ? '' : idx;
  if (idx !== null && reels[idx]) {
    const r = reels[idx];
    document.getElementById('reelModalTitle').textContent = '✏️ تعديل الفيديو / الريل';
    document.getElementById('rTitle').value = r.title || '';
    document.getElementById('rTag').value = r.tag || '';
    document.getElementById('rDesc').value = r.desc || '';
    document.getElementById('rPoster').value = r.poster || '';
    document.getElementById('rLocalVideo').value = r.localVideo || '';
    document.getElementById('rIgUrl').value = r.igUrl || '';
  } else {
    document.getElementById('reelModalTitle').textContent = '🎬 إضافة فيديو / ريل جديد';
    ['rTitle','rTag','rDesc','rPoster','rLocalVideo','rIgUrl'].forEach((id) => { document.getElementById(id).value = ''; });
  }
  document.getElementById('reelModal').classList.add('open');
}
window.openReelModal = openReelModal;
function closeReelModal() { document.getElementById('reelModal').classList.remove('open'); }
window.closeReelModal = closeReelModal;

function saveReel() {
  const title = document.getElementById('rTitle').value.trim();
  if (!title) { adminToast('⚠️ يرجى كتابة عنوان الفيديو', 'error'); return; }
  const idxVal = document.getElementById('editReelIdx').value;
  const obj = {
    id: idxVal !== '' ? reels[idxVal].id : `reel-${Date.now()}`,
    title,
    tag: document.getElementById('rTag').value.trim() || 'REEL',
    desc: document.getElementById('rDesc').value.trim(),
    poster: document.getElementById('rPoster').value.trim() || 'images/ig/buffet_lilac.jpg',
    localVideo: document.getElementById('rLocalVideo').value.trim(),
    igUrl: document.getElementById('rIgUrl').value.trim() || 'https://www.instagram.com/nana_cornerr/reels/'
  };
  if (idxVal !== '') reels[Number(idxVal)] = obj;
  else reels.push(obj);
  saveReels();
  closeReelModal();
  renderReelsAdmin();
  updateDashStats();
  adminToast('✅ تم حفظ الفيديو بنجاح', 'success');
}
window.saveReel = saveReel;

function deleteReel(idx) {
  if (!confirm('حذف هذا الفيديو من قسم الريلز؟')) return;
  reels.splice(idx, 1);
  saveReels();
  renderReelsAdmin();
  updateDashStats();
  adminToast('🗑️ تم حذف الفيديو', 'success');
}
window.deleteReel = deleteReel;

// ── Content Editor ──
function loadContentFields() {
  const c = JSON.parse(localStorage.getItem(CONTENT_STORAGE_KEY) || '{}');
  if (c.heroSubtitle) document.getElementById('heroSubtitle').value = c.heroSubtitle;
  if (c.sectionTitle) document.getElementById('sectionTitle').value = c.sectionTitle;
  if (c.sectionSubtitle) document.getElementById('sectionSubtitle').value = c.sectionSubtitle;
}

function saveHeroContent() {
  const c = JSON.parse(localStorage.getItem(CONTENT_STORAGE_KEY) || '{}');
  c.heroSubtitle = document.getElementById('heroSubtitle').value;
  localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(c));
  adminToast('✅ تم حفظ وصف الصفحة الرئيسية', 'success');
}
window.saveHeroContent = saveHeroContent;

function resetHeroContent() {
  document.getElementById('heroSubtitle').value = '';
  const c = JSON.parse(localStorage.getItem(CONTENT_STORAGE_KEY) || '{}');
  delete c.heroSubtitle;
  localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(c));
  adminToast('↩️ تم إعادة ضبط الوصف', '');
}
window.resetHeroContent = resetHeroContent;

function saveSectionContent() {
  const c = JSON.parse(localStorage.getItem(CONTENT_STORAGE_KEY) || '{}');
  c.sectionTitle = document.getElementById('sectionTitle').value;
  c.sectionSubtitle = document.getElementById('sectionSubtitle').value;
  localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(c));
  adminToast('✅ تم حفظ عنوان قسم التشكيلات', 'success');
}
window.saveSectionContent = saveSectionContent;

// ── Reset Actions ──
function resetAllProducts() {
  if (!confirm('استعادة التشكيلات الافتراضية؟')) return;
  products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  saveProducts();
  renderProductsTable();
  renderDashRecent();
  updateDashStats();
  adminToast('✅ تمت استعادة التشكيلات الافتراضية', 'success');
}
window.resetAllProducts = resetAllProducts;

function resetAllReels() {
  if (!confirm('استعادة الريلز الافتراضية؟')) return;
  reels = JSON.parse(JSON.stringify(DEFAULT_REELS));
  saveReels();
  renderReelsAdmin();
  updateDashStats();
  adminToast('✅ تمت استعادة الريلز الافتراضية', 'success');
}
window.resetAllReels = resetAllReels;

function clearAllData() {
  if (!confirm('⚠️ سيتم مسح جميع التعديلات وإعادة ضبط البيانات. هل أنت متأكد؟')) return;
  localStorage.removeItem(PRODUCTS_STORAGE_KEY);
  localStorage.removeItem(CONTENT_STORAGE_KEY);
  localStorage.removeItem(CART_STORAGE_KEY);
  localStorage.removeItem(REELS_STORAGE_KEY);
  products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  reels = JSON.parse(JSON.stringify(DEFAULT_REELS));
  saveProducts();
  saveReels();
  renderProductsTable();
  renderReelsAdmin();
  updateDashStats();
  adminToast('✅ تمت إعادة الضبط الكاملة', 'success');
}
window.clearAllData = clearAllData;

function adminLogout() {
  localStorage.removeItem(SESSION_KEY);
  window.location.href = 'login.html';
}
window.adminLogout = adminLogout;

function adminToast(msg, type = '') {
  const container = document.getElementById('adminToastContainer');
  if (!container) return;
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity .3s';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}
window.adminToast = adminToast;
