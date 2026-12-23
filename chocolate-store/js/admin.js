// ════════════════════════════════════════════
// 🛠️ CHOCOLANDO — Admin Panel JavaScript
// ════════════════════════════════════════════

// ── Default products (same as main.js) ──
const DEFAULT_PRODUCTS = [
  { id:1,  name:"داكنة بلجيكية 85%",         category:"dark",    price:55,  rating:4.9, reviews:342, description:"أجود شوكولاتة داكنة بنسبة 85% كاكاو مستوردة من مزارع بلجيكا المختارة",                          badge:"الأكثر مبيعاً", badgeType:"badge-gold", image:"images/dark_choco.jpg", emoji:"🍫" },
  { id:2,  name:"تراف حليب كراميل",           category:"milk",    price:65,  rating:4.8, reviews:218, description:"كريمة تروفل بالحليب مع قلب كراميل ذهبي — ذوب في الفم",                                          badge:"جديد",          badgeType:"badge-new",  image:"images/milk_choco.jpg", emoji:"🍬" },
  { id:3,  name:"شوكولاتة بيضاء فانيليا",     category:"white",   price:48,  rating:4.7, reviews:156, description:"شوكولاتة بيضاء ناعمة مع لمسة فانيليا وتوت عفريت جفف",                                           badge:null,            badgeType:null,         image:null,                    emoji:"⬜" },
  { id:4,  name:"داكنة بالبندق الكامل",       category:"nuts",    price:72,  rating:4.9, reviews:289, description:"قطعة شوكولاتة داكنة غنية محشوة ببندق كامل مشوي باللون الذهبي",                                  badge:"الأكثر مبيعاً", badgeType:"badge-gold", image:"images/nut_choco.jpg",  emoji:"🌰" },
  { id:5,  name:"صندوق هدايا ملكي",           category:"gift",    price:145, rating:5.0, reviews:94,  description:"صندوق هدايا فاخر يحتوي على 24 قطعة مختارة من أجود أنواع الشوكولاتة",                            badge:"حصري",          badgeType:"badge-red",  image:"images/gift_box.jpg",   emoji:"🎁" },
  { id:6,  name:"مجموعة الذواقين الخاصة",     category:"special", price:199, rating:5.0, reviews:47,  description:"تشكيلة حصرية من 36 قطعة شوكولاتة يدوية بنكهات عالمية نادرة",                                   badge:"VIP",           badgeType:"badge-red",  image:null,                    emoji:"❤️" },
  { id:7,  name:"داكنة بالفلفل الحار",        category:"dark",    price:58,  rating:4.6, reviews:88,  description:"مزيج جريء من الشوكولاتة الداكنة مع لمسة فلفل حار مكسيكي — للمغامرين فقط!",                     badge:"جديد",          badgeType:"badge-new",  image:"images/dark_choco.jpg", emoji:"🌶️" },
  { id:8,  name:"لوح حليب بالراحة التركية",   category:"milk",    price:42,  rating:4.7, reviews:134, description:"شوكولاتة بالحليب الناعمة مع قطع من الراحة التركية بماء الورد",                                  badge:null,            badgeType:null,         image:"images/milk_choco.jpg", emoji:"🍬" },
  { id:9,  name:"بيضاء بالتوت البري",         category:"white",   price:52,  rating:4.8, reviews:101, description:"شوكولاتة بيضاء فاخرة مع قطع توت بري مجفف وزبدة الكاكاو",                                       badge:null,            badgeType:null,         image:null,                    emoji:"🫐" },
  { id:10, name:"ترافل اللوز والقشطة",        category:"nuts",    price:68,  rating:4.9, reviews:176, description:"كرات ترافل ناعمة محشوة بكريمة اللوز مع قشرة شوكولاتة داكنة مقرمشة",                            badge:"مميز",          badgeType:"badge-gold", image:"images/nut_choco.jpg",  emoji:"🌰" },
  { id:11, name:"طقم العروس الفاخر",          category:"gift",    price:250, rating:5.0, reviews:32,  description:"طقم هدايا عروس فاخر بعلبة مخملية ذهبية مع 48 قطعة شوكولاتة مختارة",                            badge:"حصري",          badgeType:"badge-red",  image:"images/gift_box.jpg",   emoji:"💍" },
  { id:12, name:"مجموعة النكهات العالمية",     category:"special", price:120, rating:4.8, reviews:63,  description:"رحلة عالمية في عالم الشوكولاتة — نكهات من بلجيكا، سويسرا، فرنسا وإيطاليا",                     badge:"نادر",          badgeType:"badge-gold", image:null,                    emoji:"🌍" }
];

// ── State ──
let products      = [];
let deleteTargetId = null;

// ── Init ──
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  renderProductsTable();
  renderDashRecent();
  renderCategories();
  loadContentFields();
  updateDashStats();
});

// ══════════════════════════════════════
// DATA
// ══════════════════════════════════════
function loadProducts() {
  const stored = localStorage.getItem('chocolando_products');
  products = stored ? JSON.parse(stored) : JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
}

function saveProducts() {
  localStorage.setItem('chocolando_products', JSON.stringify(products));
}

// ══════════════════════════════════════
// TAB SWITCHING
// ══════════════════════════════════════
function switchTab(tabName, el) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.sidebar-nav-item').forEach(i => i.classList.remove('active'));
  document.getElementById(`tab-${tabName}`).classList.add('active');
  el.classList.add('active');

  const titles = {
    dashboard:'📊 لوحة التحكم',
    products: '🍫 إدارة المنتجات',
    content:  '✏️ تعديل المحتوى',
    categories:'📂 إدارة الأقسام',
    settings: '⚙️ الإعدادات'
  };
  document.getElementById('topbarTitle').textContent = titles[tabName] || '';

  if (tabName === 'products')   renderProductsTable();
  if (tabName === 'dashboard')  { renderDashRecent(); updateDashStats(); }
  if (tabName === 'categories') renderCategories();
}
window.switchTab = switchTab;

// ══════════════════════════════════════
// PRODUCTS TABLE
// ══════════════════════════════════════
function renderProductsTable() {
  const tbody = document.getElementById('productsTableBody');
  const catBadges = {
    dark:'badge-dark', milk:'badge-milk', white:'badge-white',
    nuts:'badge-nuts', gift:'badge-gift', special:'badge-special'
  };
  const catNames = {
    dark:'داكنة', milk:'بالحليب', white:'بيضاء',
    nuts:'مكسرات', gift:'هدايا', special:'خاصة'
  };
  if (!products.length) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:40px;color:var(--text-muted);">لا توجد منتجات</td></tr>`;
    return;
  }
  tbody.innerHTML = products.map(p => `
    <tr>
      <td>
        <div class="td-product">
          <div class="product-thumb">
            ${p.image
              ? `<img src="${p.image}" alt="${p.name}" onerror="this.style.display='none';this.nextElementSibling.style.display='block'" /><span style="display:none">${p.emoji||'🍫'}</span>`
              : `<span>${p.emoji||'🍫'}</span>`
            }
          </div>
          <div>
            <div class="td-name">${p.name}</div>
            <div class="td-cat">${p.description?.substring(0,40)||''}...</div>
          </div>
        </div>
      </td>
      <td><span class="badge ${catBadges[p.category]||''}">${catNames[p.category]||p.category}</span></td>
      <td class="td-price">${p.price} ريال</td>
      <td style="color:var(--gold)">⭐ ${p.rating} <small style="color:var(--text-dim)">(${p.reviews})</small></td>
      <td>
        <div class="td-actions">
          <button class="action-btn action-edit" onclick="openEditModal(${p.id})" title="تعديل" aria-label="تعديل">✏️</button>
          <button class="action-btn action-delete" onclick="openDeleteModal(${p.id})" title="حذف" aria-label="حذف">🗑️</button>
        </div>
      </td>
    </tr>
  `).join('');
}

// ══════════════════════════════════════
// DASHBOARD
// ══════════════════════════════════════
function updateDashStats() {
  document.getElementById('stat-products').textContent = products.length;
}

function renderDashRecent() {
  const el = document.getElementById('dashRecentProducts');
  const recent = [...products].slice(-5).reverse();
  el.innerHTML = `<div style="display:grid;gap:12px;">` + recent.map(p => `
    <div style="display:flex;align-items:center;gap:14px;padding:12px;background:rgba(255,255,255,0.03);border-radius:10px;border:1px solid var(--glass-border);">
      <div style="width:44px;height:44px;border-radius:10px;background:var(--brown-mid);display:flex;align-items:center;justify-content:center;font-size:1.5rem;flex-shrink:0;">
        ${p.image ? `<img src="${p.image}" style="width:100%;height:100%;object-fit:cover;border-radius:10px;" onerror="this.textContent='${p.emoji||'🍫'}';this.style.objectFit='none'" />` : p.emoji||'🍫'}
      </div>
      <div style="flex:1;">
        <div style="font-weight:700;color:var(--cream);font-size:.9rem;">${p.name}</div>
        <div style="font-size:.8rem;color:var(--text-muted);">${p.price} ريال</div>
      </div>
      <button class="btn btn-outline" style="font-size:.8rem;padding:6px 14px;" onclick="openEditModal(${p.id})">تعديل</button>
    </div>
  `).join('') + `</div>`;
}

// ══════════════════════════════════════
// CATEGORIES
// ══════════════════════════════════════
function renderCategories() {
  const cats = [
    { id:'dark',    label:'شوكولاتة داكنة', emoji:'🍫' },
    { id:'milk',    label:'بالحليب',         emoji:'🥛' },
    { id:'white',   label:'بيضاء',           emoji:'⬜' },
    { id:'nuts',    label:'بالمكسرات',       emoji:'🌰' },
    { id:'gift',    label:'هدايا',           emoji:'🎁' },
    { id:'special', label:'خاصة',            emoji:'❤️' }
  ];
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = cats.map(c => {
    const count = products.filter(p => p.category === c.id).length;
    return `
      <div style="background:rgba(255,255,255,0.04);border:1px solid var(--glass-border);border-radius:14px;padding:20px;text-align:center;transition:all .3s;">
        <div style="font-size:2.5rem;margin-bottom:10px;">${c.emoji}</div>
        <div style="font-weight:700;color:var(--cream);margin-bottom:6px;">${c.label}</div>
        <div style="font-size:.85rem;color:var(--gold);">${count} منتج</div>
      </div>
    `;
  }).join('');
}

// ══════════════════════════════════════
// PRODUCT MODAL — ADD
// ══════════════════════════════════════
function openAddModal() {
  document.getElementById('modalTitle').textContent = '➕ إضافة منتج جديد';
  document.getElementById('editProductId').value = '';
  clearModalFields();
  document.getElementById('productModal').classList.add('open');
}
window.openAddModal = openAddModal;

function openEditModal(id) {
  const p = products.find(pr => pr.id === id);
  if (!p) return;
  document.getElementById('modalTitle').textContent = '✏️ تعديل المنتج';
  document.getElementById('editProductId').value = id;
  document.getElementById('pName').value      = p.name;
  document.getElementById('pCategory').value  = p.category;
  document.getElementById('pPrice').value     = p.price;
  document.getElementById('pRating').value    = p.rating;
  document.getElementById('pReviews').value   = p.reviews;
  document.getElementById('pDesc').value      = p.description || '';
  document.getElementById('pBadge').value     = p.badge || '';
  document.getElementById('pBadgeType').value = p.badgeType || 'badge-gold';
  document.getElementById('pEmoji').value     = p.emoji || '🍫';
  document.getElementById('pImageData').value = p.imageData || '';

  const preview = document.getElementById('imagePreviewEl');
  if (p.imageData) {
    preview.src = p.imageData;
    preview.style.display = 'block';
  } else {
    preview.style.display = 'none';
  }

  document.getElementById('productModal').classList.add('open');
}
window.openEditModal = openEditModal;

function closeModal() {
  document.getElementById('productModal').classList.remove('open');
}
window.closeModal = closeModal;

function clearModalFields() {
  ['pName','pPrice','pRating','pReviews','pDesc','pBadge','pEmoji','pImageData'].forEach(id => {
    document.getElementById(id).value = '';
  });
  document.getElementById('pCategory').value  = 'dark';
  document.getElementById('pBadgeType').value = 'badge-gold';
  document.getElementById('pEmoji').value     = '🍫';
  document.getElementById('imagePreviewEl').style.display = 'none';
}

function saveProduct() {
  const name  = document.getElementById('pName').value.trim();
  const price = parseFloat(document.getElementById('pPrice').value);
  if (!name || !price) { adminToast('⚠️ يرجى ملء الحقول الإلزامية (الاسم والسعر)', 'error'); return; }

  const editId = document.getElementById('editProductId').value;
  const imageData = document.getElementById('pImageData').value;

  const productData = {
    name,
    category:  document.getElementById('pCategory').value,
    price,
    rating:    parseFloat(document.getElementById('pRating').value) || 4.5,
    reviews:   parseInt(document.getElementById('pReviews').value)  || 0,
    description: document.getElementById('pDesc').value.trim(),
    badge:      document.getElementById('pBadge').value.trim() || null,
    badgeType:  document.getElementById('pBadgeType').value || null,
    emoji:      document.getElementById('pEmoji').value || '🍫',
    image:      imageData ? null : (editId ? products.find(p=>p.id==editId)?.image || null : null),
    imageData:  imageData || null
  };

  // If imageData is base64, use it as the image src too
  if (imageData) productData.image = imageData;

  if (editId) {
    const idx = products.findIndex(p => p.id == editId);
    if (idx !== -1) products[idx] = { ...products[idx], ...productData };
    adminToast('✅ تم تحديث المنتج بنجاح!', 'success');
  } else {
    const newId = products.length ? Math.max(...products.map(p=>p.id)) + 1 : 1;
    products.push({ id: newId, ...productData });
    adminToast('✅ تمت إضافة المنتج بنجاح!', 'success');
  }

  saveProducts();
  closeModal();
  renderProductsTable();
  renderDashRecent();
  updateDashStats();
}
window.saveProduct = saveProduct;

// ══════════════════════════════════════
// DELETE MODAL
// ══════════════════════════════════════
function openDeleteModal(id) {
  deleteTargetId = id;
  document.getElementById('deleteModal').classList.add('open');
}
window.openDeleteModal = openDeleteModal;

function closeDeleteModal() {
  deleteTargetId = null;
  document.getElementById('deleteModal').classList.remove('open');
}
window.closeDeleteModal = closeDeleteModal;

function confirmDelete() {
  if (!deleteTargetId) return;
  products = products.filter(p => p.id !== deleteTargetId);
  saveProducts();
  closeDeleteModal();
  renderProductsTable();
  renderDashRecent();
  updateDashStats();
  adminToast('🗑️ تم حذف المنتج بنجاح', 'success');
}
window.confirmDelete = confirmDelete;

// ══════════════════════════════════════
// IMAGE PREVIEW
// ══════════════════════════════════════
function previewImage(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const preview = document.getElementById('imagePreviewEl');
    preview.src = e.target.result;
    preview.style.display = 'block';
    document.getElementById('pImageData').value = e.target.result;
  };
  reader.readAsDataURL(file);
}
window.previewImage = previewImage;

// ══════════════════════════════════════
// CONTENT EDITOR
// ══════════════════════════════════════
function loadContentFields() {
  const c = JSON.parse(localStorage.getItem('chocolando_content') || '{}');
  if (c.heroTitle)        document.getElementById('heroTitle').value        = c.heroTitle;
  if (c.heroSubtitle)     document.getElementById('heroSubtitle').value     = c.heroSubtitle;
  if (c.sectionTitle)     document.getElementById('sectionTitle').value     = c.sectionTitle;
  if (c.sectionSubtitle)  document.getElementById('sectionSubtitle').value  = c.sectionSubtitle;
  updateHeroPreview();

  document.getElementById('heroTitle').addEventListener('input', updateHeroPreview);
  document.getElementById('heroSubtitle').addEventListener('input', updateHeroPreview);
}

function updateHeroPreview() {
  const title    = document.getElementById('heroTitle').value;
  const subtitle = document.getElementById('heroSubtitle').value;
  const preview  = document.getElementById('heroPreviewContent');
  preview.innerHTML = `
    <div style="margin-bottom:8px;">${title || '<em style="color:var(--text-dim)">العنوان...</em>'}</div>
    <div style="font-size:.85rem;color:var(--text-muted);">${subtitle || '<em style="color:var(--text-dim)">النص التوضيحي...</em>'}</div>
  `;
}

function saveHeroContent() {
  const c = JSON.parse(localStorage.getItem('chocolando_content') || '{}');
  c.heroTitle    = document.getElementById('heroTitle').value;
  c.heroSubtitle = document.getElementById('heroSubtitle').value;
  localStorage.setItem('chocolando_content', JSON.stringify(c));
  adminToast('✅ تم حفظ محتوى Hero بنجاح!', 'success');
}
window.saveHeroContent = saveHeroContent;

function resetHeroContent() {
  document.getElementById('heroTitle').value    = '';
  document.getElementById('heroSubtitle').value = '';
  const c = JSON.parse(localStorage.getItem('chocolando_content') || '{}');
  delete c.heroTitle; delete c.heroSubtitle;
  localStorage.setItem('chocolando_content', JSON.stringify(c));
  updateHeroPreview();
  adminToast('↩️ تم إعادة الضبط', '');
}
window.resetHeroContent = resetHeroContent;

function saveSectionContent() {
  const c = JSON.parse(localStorage.getItem('chocolando_content') || '{}');
  c.sectionTitle    = document.getElementById('sectionTitle').value;
  c.sectionSubtitle = document.getElementById('sectionSubtitle').value;
  localStorage.setItem('chocolando_content', JSON.stringify(c));
  adminToast('✅ تم حفظ عنوان القسم بنجاح!', 'success');
}
window.saveSectionContent = saveSectionContent;

// ══════════════════════════════════════
// SETTINGS
// ══════════════════════════════════════
function saveCredentials() {
  const u = document.getElementById('newUsername').value.trim();
  const p = document.getElementById('newPassword').value;
  if (!u || !p) { adminToast('⚠️ يرجى ملء الحقلين', 'error'); return; }
  adminToast('⚠️ ملاحظة: تغيير بيانات الدخول يتطلب تعديل ملف auth.js في النسخة الحالية', 'error');
}
window.saveCredentials = saveCredentials;

function resetAllProducts() {
  if (!confirm('هل أنت متأكد من إعادة تعيين جميع المنتجات للإعدادات الافتراضية؟')) return;
  products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  saveProducts();
  renderProductsTable();
  renderDashRecent();
  updateDashStats();
  adminToast('✅ تم إعادة تعيين المنتجات بنجاح', 'success');
}
window.resetAllProducts = resetAllProducts;

function clearAllData() {
  if (!confirm('⚠️ سيتم مسح جميع البيانات بما فيها المنتجات والمحتوى. هل أنت متأكد؟')) return;
  localStorage.removeItem('chocolando_products');
  localStorage.removeItem('chocolando_content');
  localStorage.removeItem('chocolando_cart');
  products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  saveProducts();
  renderProductsTable();
  adminToast('✅ تم مسح جميع البيانات وإعادة الضبط', 'success');
}
window.clearAllData = clearAllData;

// ══════════════════════════════════════
// LOGOUT
// ══════════════════════════════════════
function adminLogout() {
  localStorage.removeItem('chocolando_admin_session');
  window.location.href = 'login.html';
}
window.adminLogout = adminLogout;

// ══════════════════════════════════════
// TOAST
// ══════════════════════════════════════
function adminToast(msg, type = '') {
  const container = document.getElementById('adminToastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity .3s';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
window.adminToast = adminToast;

// Close modals on overlay click
document.getElementById('productModal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});
document.getElementById('deleteModal').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeDeleteModal();
});
