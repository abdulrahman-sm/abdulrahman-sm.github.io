/* ═══════════════════════════════════════════════════
   YCTA Admin — JavaScript
   ═══════════════════════════════════════════════════ */

/* ────────────────────────────────────────────────────
   AUTH
──────────────────────────────────────────────────── */
const SESSION_KEY = 'ycta_admin_session';
const ACCOUNTS_KEY = 'ycta_admin_accounts';

/* Load accounts from localStorage, fallback to default */
function getAccounts() {
  try {
    const saved = localStorage.getItem(ACCOUNTS_KEY);
    if (saved) return JSON.parse(saved);
  } catch(e) {}
  return [{ user: 'admin', pass: 'ycta2024' }];
}
function saveAccounts(accounts) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

function doLogin(e) {
  e.preventDefault();
  const user = document.getElementById('loginUser').value.trim();
  const pass = document.getElementById('loginPass').value;
  const err  = document.getElementById('loginError');
  const accounts = getAccounts();

  const match = accounts.find(a => a.user === user && a.pass === pass);
  if (match) {
    sessionStorage.setItem(SESSION_KEY, user);
    err.style.display = 'none';
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminPanel').style.display  = 'flex';
    initAdmin();
  } else {
    err.style.display = 'flex';
  }
}

function doLogout(e) {
  e.preventDefault();
  if (confirm('هل تريد تسجيل الخروج؟')) {
    sessionStorage.removeItem(SESSION_KEY);
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('adminPanel').style.display  = 'none';
  }
}

function togglePass() {
  const inp  = document.getElementById('loginPass');
  const icon = document.getElementById('eyeIcon');
  if (inp.type === 'password') {
    inp.type = 'text';
    icon.className = 'bi bi-eye-slash';
  } else {
    inp.type = 'password';
    icon.className = 'bi bi-eye';
  }
}

// Auto-login if session exists
window.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem(SESSION_KEY)) {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('adminPanel').style.display  = 'flex';
    initAdmin();
  }
});

/* ────────────────────────────────────────────────────
   ADMIN INIT
──────────────────────────────────────────────────── */
function initAdmin() {
  setupSidebar();
  setupSidebarToggle();
  loadSavedData();
  renderNewsList();
  renderGalleryList();
  renderBranchList();
  renderAccounts();
  setupColorPreview();
}

function setupColorPreview() {
  ['ap_primary','ap_accent'].forEach(id => {
    const inp = document.getElementById(id);
    const hex = document.getElementById(id + '_hex');
    const prev = document.getElementById(id === 'ap_primary' ? 'prev_primary' : 'prev_accent');
    if (!inp) return;
    inp.addEventListener('input', function(){
      if (hex)  hex.value = inp.value;
      if (prev) prev.style.background = inp.value;
    });
  });
}

/* ────────────────────────────────────────────────────
   SIDEBAR NAV + TABS
──────────────────────────────────────────────────── */
function setupSidebar() {
  document.querySelectorAll('.snav[data-tab]').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      switchTab(link.dataset.tab);
    });
  });
}

function switchTab(tab) {
  // Update nav active
  document.querySelectorAll('.snav').forEach(l => l.classList.remove('active'));
  const target = document.querySelector(`.snav[data-tab="${tab}"]`);
  if (target) target.classList.add('active');

  // Show tab
  document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
  const tabEl = document.getElementById('tab-' + tab);
  if (tabEl) tabEl.classList.add('active');

  // Update page title
  const titles = {
    dashboard:  'لوحة التحكم',
    hero:       'قسم الهيرو',
    general:    'عن الشركة والإعدادات العامة',
    stats:      'الإحصائيات',
    services:   'الخدمات والأسعار',
    news:       'إدارة الأخبار',
    newspage:   'صفحة الأخبار',
    gallery:    'معرض الصور',
    branches:   'الفروع والوكلاء',
    contact:    'معلومات التواصل',
    appearance: 'الألوان والمظهر',
    social:     'التواصل الاجتماعي',
    security:   'الأمان وكلمة المرور',
  };
  document.getElementById('pageTitle').textContent = titles[tab] || 'لوحة التحكم';

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('open');
}

function setupSidebarToggle() {
  const toggle = document.getElementById('sidebarToggle');
  const sidebar = document.getElementById('sidebar');
  if (toggle && sidebar) {
    toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  }
}

/* ────────────────────────────────────────────────────
   DEFAULT DATA
──────────────────────────────────────────────────── */
const defaultNews = [
  {
    id: 1,
    title: 'الشيباني يقوم بزيارة خاصة للجمعية العمانية للسيارات',
    date:  'منذ سنتين',
    img:   'assets/img/news-1.jpg',
    url:   'news-detail.html?id=1',
    category: 'أخبار النادي',
  },
  {
    id: 2,
    title: 'تكريم الإدارة العليا وموظفي القطاع التجاري',
    date:  'منذ 3 سنوات',
    img:   'assets/img/news-3.jpg',
    url:   'news-detail.html?id=2',
    category: 'أخبار النادي',
  },
  {
    id: 3,
    title: 'حصول النادي اليمني للسياحة والسيارات على درع التميز',
    date:  'منذ 3 سنوات',
    img:   'assets/img/news-2.jpg',
    url:   'news-detail.html?id=3',
    category: 'أخبار النادي',
  },
];

const defaultGallery = [
  'assets/img/news-1.jpg',
  'assets/img/news-3.jpg',
  'assets/img/news-2.jpg',
  'assets/img/about-img.jpg',
  'assets/img/book-carnet.png',
  'assets/img/license-idp.png',
];

const defaultBranches = [
  { flag:'🇾🇪', type:'المركز الرئيسي', city:'صنعاء', addr:'شارع الزبيري قبل جولة عصر جوار يمن موبايل', phone:'+967 01 215 774' },
  { flag:'🇾🇪', type:'فرع',           city:'عدن',   addr:'جولة السفينة، بداية شارع التسعين',           phone:'+967 02 328 282' },
  { flag:'🇪🇬', type:'وكيل',          city:'مصر · كاستيل للتجارة',    addr:'وكيل بيع رخصة السواقة الدولية', phone:'+20 120 202 7003' },
  { flag:'🇪🇬', type:'وكيل',          city:'مصر · سيزنال جلوبال',     addr:'وكيل بيع رخصة السواقة الدولية', phone:'+20 100 306 2223' },
  { flag:'🇲🇾', type:'وكيل',          city:'ماليزيا · سيزنال جلوبال', addr:'وكيل بيع رخصة السواقة الدولية', phone:'+60 111 161 1183' },
  { flag:'🇲🇾', type:'وكيل',          city:'ماليزيا · مجموعة الشيباني',addr:'وكيل بيع رخصة السواقة الدولية', phone:'+60 111 500 5002' },
  { flag:'🇹🇷', type:'وكيل',          city:'تركيا · إسطنبول',         addr:'محمد العلفي',                   phone:'+90 507 320 2424' },
  { flag:'🇪🇹', type:'وكيل',          city:'إثيوبيا · أديس أبابا',   addr:'عماد',                          phone:'+967 770 119 434' },
  { flag:'🇬🇷', type:'وكيل',          city:'اليونان · أثينا',         addr:'وكيل بيع رخصة السواقة الدولية', phone:'+30 694 444 5200' },
];

let newsItems    = [...defaultNews];
let galleryItems = [...defaultGallery];
let branchItems  = [...defaultBranches];

/* ────────────────────────────────────────────────────
   LOAD / SAVE
──────────────────────────────────────────────────── */
function loadSavedData() {
  try {
    const saved = localStorage.getItem('ycta_admin_content');
    if (!saved) return;
    const data = JSON.parse(saved);
    if (data.newsItems)    newsItems    = data.newsItems;
    if (data.galleryItems) galleryItems = data.galleryItems;
    if (data.branchItems)  branchItems  = data.branchItems;

    // Load field values
    if (data.general) {
      Object.entries(data.general).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
      });
    }

    if (data.services) {
      Object.entries(data.services).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
      });
    }

    if (data.contact) {
      Object.entries(data.contact).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) el.value = val;
      });
    }

    updateNewsCount();
  } catch(e) {
    console.warn('Load error:', e);
  }
}

function saveAll() {
  // Collect all form data
  const general = {};
  ['g_company_ar','g_company_en','g_email','g_phone','g_twitter','g_facebook','g_instagram','g_linkedin','g_about'].forEach(id => {
    const el = document.getElementById(id);
    if (el) general[id] = el.value;
  });

  const services = {};
  ['s_lic_yemeni','s_lic_nonYemeni','s_lic_desc','s_book_fee','s_book_deposit','s_book_desc'].forEach(id => {
    const el = document.getElementById(id);
    if (el) services[id] = el.value;
  });

  const contact = {};
  ['c_addr','c_phone','c_email','c_hours','c_map'].forEach(id => {
    const el = document.getElementById(id);
    if (el) contact[id] = el.value;
  });

  // Collect gallery URLs
  galleryItems = [];
  document.querySelectorAll('.gallery-item-row input').forEach(inp => {
    if (inp.value.trim()) galleryItems.push(inp.value.trim());
  });

  // Collect branch data
  branchItems = [];
  document.querySelectorAll('.branch-item').forEach(item => {
    branchItems.push({
      flag:  item.querySelector('[data-field="flag"]')?.value  || '',
      type:  item.querySelector('[data-field="type"]')?.value  || '',
      city:  item.querySelector('[data-field="city"]')?.value  || '',
      addr:  item.querySelector('[data-field="addr"]')?.value  || '',
      phone: item.querySelector('[data-field="phone"]')?.value || '',
    });
  });

  const payload = {
    general,
    services,
    contact,
    newsItems,
    galleryItems,
    branchItems,
  };

  localStorage.setItem('ycta_admin_content', JSON.stringify(payload));
  showToast();
  updateNewsCount();
}

function resetAll(e) {
  e && e.preventDefault();
  if (!confirm('هل تريد إعادة ضبط جميع البيانات للقيم الافتراضية؟')) return;
  localStorage.removeItem('ycta_admin_content');
  newsItems    = [...defaultNews];
  galleryItems = [...defaultGallery];
  branchItems  = [...defaultBranches];
  renderNewsList();
  renderGalleryList();
  renderBranchList();
  showToast('تم إعادة الضبط بنجاح!');
}

function showToast(msg) {
  const t = document.getElementById('saveToast');
  if (msg) t.innerHTML = `<i class="bi bi-check-circle-fill"></i> ${msg}`;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

function updateNewsCount() {
  const el = document.getElementById('newsCount');
  if (el) el.textContent = newsItems.length + ' أخبار';
}

/* ────────────────────────────────────────────────────
   NEWS MANAGEMENT
──────────────────────────────────────────────────── */
function renderNewsList() {
  const list = document.getElementById('newsList');
  if (!list) return;
  list.innerHTML = '';
  newsItems.forEach((item, idx) => {
    const card = document.createElement('div');
    card.className = 'news-item-card';
    card.dataset.idx = idx;
    card.innerHTML = `
      <div class="nic-header">
        <strong>${item.title || 'خبر جديد'}</strong>
        <div class="nic-actions">
          <button class="toggle-btn" onclick="toggleNews(this)" title="توسيع"><i class="bi bi-chevron-down"></i></button>
          <button class="del-btn" onclick="deleteNews(${idx})" title="حذف"><i class="bi bi-trash3-fill"></i></button>
        </div>
      </div>
      <div class="nic-body" style="display:none">
        <div class="form-grid">
          <div class="form-group full">
            <label>عنوان الخبر</label>
            <input type="text" value="${escHtml(item.title)}" onchange="newsItems[${idx}].title=this.value; updateNewsHeader(this)" />
          </div>
          <div class="form-group">
            <label>التاريخ</label>
            <input type="text" value="${escHtml(item.date)}" onchange="newsItems[${idx}].date=this.value" />
          </div>
          <div class="form-group">
            <label>التصنيف</label>
            <input type="text" value="${escHtml(item.category||'أخبار النادي')}" onchange="newsItems[${idx}].category=this.value" />
          </div>
          <div class="form-group full">
            <label>رابط الصورة</label>
            <input type="url" value="${escHtml(item.img)}" onchange="newsItems[${idx}].img=this.value" />
          </div>
          <div class="form-group full">
            <label>رابط الخبر</label>
            <input type="url" value="${escHtml(item.url)}" onchange="newsItems[${idx}].url=this.value" />
          </div>
        </div>
      </div>`;
    list.appendChild(card);
  });
  updateNewsCount();
}

function toggleNews(btn) {
  const body = btn.closest('.news-item-card').querySelector('.nic-body');
  const icon = btn.querySelector('i');
  if (body.style.display === 'none') {
    body.style.display = 'block';
    icon.className = 'bi bi-chevron-up';
  } else {
    body.style.display = 'none';
    icon.className = 'bi bi-chevron-down';
  }
}

function updateNewsHeader(input) {
  const header = input.closest('.news-item-card').querySelector('.nic-header strong');
  if (header) header.textContent = input.value || 'خبر جديد';
}

function deleteNews(idx) {
  if (!confirm('هل تريد حذف هذا الخبر؟')) return;
  newsItems.splice(idx, 1);
  renderNewsList();
}

function addNewsItem() {
  newsItems.push({
    id:       Date.now(),
    title:    'خبر جديد',
    date:     'الآن',
    img:      '',
    url:      '#',
    category: 'أخبار النادي',
  });
  renderNewsList();
  // Open last card
  setTimeout(() => {
    const cards  = document.querySelectorAll('.news-item-card');
    const last   = cards[cards.length - 1];
    if (last) {
      last.querySelector('.nic-body').style.display = 'block';
      last.querySelector('.toggle-btn i').className = 'bi bi-chevron-up';
      last.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, 100);
}

/* ────────────────────────────────────────────────────
   GALLERY MANAGEMENT
──────────────────────────────────────────────────── */
function renderGalleryList() {
  const list = document.getElementById('galleryList');
  if (!list) return;
  list.innerHTML = '';
  galleryItems.forEach((src, idx) => {
    const row = document.createElement('div');
    row.className = 'gallery-item-row';
    row.innerHTML = `
      <div class="gif-preview">
        <img src="${escHtml(src)}" alt="صورة ${idx+1}" onerror="this.style.display='none'" />
      </div>
      <input type="url" value="${escHtml(src)}" placeholder="https://..." oninput="updateGalleryPreview(this)" />
      <button onclick="deleteGalleryItem(${idx})"><i class="bi bi-trash3-fill"></i></button>`;
    list.appendChild(row);
  });
}

function updateGalleryPreview(input) {
  const preview = input.previousElementSibling?.querySelector('img');
  if (preview) {
    preview.src = input.value;
    preview.style.display = '';
  }
}

function addGalleryItem() {
  galleryItems.push('');
  renderGalleryList();
  const inputs = document.querySelectorAll('.gallery-item-row input');
  inputs[inputs.length - 1]?.focus();
}

function deleteGalleryItem(idx) {
  galleryItems.splice(idx, 1);
  renderGalleryList();
}

/* ────────────────────────────────────────────────────
   BRANCH MANAGEMENT
──────────────────────────────────────────────────── */
function renderBranchList() {
  const list = document.getElementById('branchList');
  if (!list) return;
  list.innerHTML = '';
  branchItems.forEach((br, idx) => {
    const item = document.createElement('div');
    item.className = 'branch-item';
    item.innerHTML = `
      <div class="bi-header">
        <strong>${br.flag} ${br.city}</strong>
        <button class="bi-del" onclick="deleteBranch(${idx})"><i class="bi bi-trash3-fill"></i></button>
      </div>
      <div class="bi-body">
        <div class="form-grid">
          <div class="form-group">
            <label>العلم (إيموجي)</label>
            <input type="text" data-field="flag" value="${escHtml(br.flag)}" />
          </div>
          <div class="form-group">
            <label>النوع</label>
            <input type="text" data-field="type" value="${escHtml(br.type)}" />
          </div>
          <div class="form-group">
            <label>المدينة / الاسم</label>
            <input type="text" data-field="city" value="${escHtml(br.city)}" />
          </div>
          <div class="form-group">
            <label>رقم الهاتف</label>
            <input type="text" data-field="phone" value="${escHtml(br.phone)}" />
          </div>
          <div class="form-group full">
            <label>العنوان</label>
            <input type="text" data-field="addr" value="${escHtml(br.addr)}" />
          </div>
        </div>
      </div>`;
    list.appendChild(item);
  });
}

function addBranch() {
  branchItems.push({ flag:'🌍', type:'وكيل', city:'مدينة جديدة', addr:'', phone:'' });
  renderBranchList();
  const items = document.querySelectorAll('.branch-item');
  items[items.length - 1]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function deleteBranch(idx) {
  if (!confirm('هل تريد حذف هذا الفرع؟')) return;
  branchItems.splice(idx, 1);
  renderBranchList();
}

/* ────────────────────────────────────────────────────
   REQUIREMENTS HELPERS
──────────────────────────────────────────────────── */
function addReq(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  const item = document.createElement('div');
  item.className = 'req-item';
  item.innerHTML = `<input type="text" placeholder="أدخل المتطلب..." /><button onclick="removeReq(this)"><i class="bi bi-trash3-fill"></i></button>`;
  container.appendChild(item);
  item.querySelector('input').focus();
}

function removeReq(btn) {
  btn.closest('.req-item').remove();
}

/* ────────────────────────────────────────────────────
   UTILS
──────────────────────────────────────────────────── */
function escHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ────────────────────────────────────────────────────
   ACCOUNTS MANAGEMENT
──────────────────────────────────────────────────── */
function renderAccounts() {
  const accounts = getAccounts();
  const list = document.getElementById('accountsList');
  if (!list) return;
  list.innerHTML = accounts.map((a, i) => `
    <div class="req-item" style="align-items:center;gap:.75rem;flex-wrap:wrap;">
      <input type="text" placeholder="اسم المستخدم" value="${esc(a.user)}"
             id="acc_user_${i}" style="flex:1;min-width:120px;" />
      <input type="password" placeholder="كلمة المرور" value="${esc(a.pass)}"
             id="acc_pass_${i}" style="flex:1;min-width:120px;" />
      <button onclick="removeAccount(${i})" ${accounts.length === 1 ? 'disabled title="يجب أن يبقى حساب واحد على الأقل"' : ''}>
        <i class="bi bi-trash3-fill"></i>
      </button>
    </div>`).join('');
}

function saveAccountsFromUI() {
  const accounts = getAccounts();
  const updated = accounts.map((_, i) => ({
    user: document.getElementById('acc_user_' + i)?.value.trim() || '',
    pass: document.getElementById('acc_pass_' + i)?.value || ''
  })).filter(a => a.user && a.pass);
  if (updated.length === 0) { alert('يجب أن يبقى حساب واحد على الأقل!'); return; }
  saveAccounts(updated);
  showToast();
  renderAccounts();
}

function addAccount() {
  const accounts = getAccounts();
  accounts.push({ user: '', pass: '' });
  saveAccounts(accounts);
  renderAccounts();
  // focus new user field
  setTimeout(() => {
    const last = document.getElementById('acc_user_' + (accounts.length - 1));
    if (last) last.focus();
  }, 100);
}

function removeAccount(i) {
  const accounts = getAccounts();
  if (accounts.length <= 1) return;
  if (!confirm('هل تريد حذف هذا الحساب؟')) return;
  accounts.splice(i, 1);
  saveAccounts(accounts);
  renderAccounts();
}

function updateCredentials() {
  const curUser = document.getElementById('sec_cur_user')?.value.trim();
  const newUser = document.getElementById('sec_new_user')?.value.trim();
  const curPass = document.getElementById('sec_cur_pass')?.value;
  const newPass = document.getElementById('sec_new_pass')?.value;
  const confirm = document.getElementById('sec_confirm_pass')?.value;
  const msg     = document.getElementById('secMsg');

  function showMsg(text, ok) {
    msg.style.display = 'block';
    msg.style.background = ok ? '#d1fae5' : '#fee2e2';
    msg.style.color      = ok ? '#065f46' : '#991b1b';
    msg.innerHTML = (ok ? '✅ ' : '❌ ') + text;
  }

  const accounts = getAccounts();
  const loggedUser = sessionStorage.getItem('ycta_admin_session') || '';
  const account = accounts.find(a => a.user === (curUser || loggedUser) && a.pass === curPass);

  if (!curPass) { showMsg('أدخل كلمة المرور الحالية أولاً', false); return; }
  if (!account) { showMsg('اسم المستخدم أو كلمة المرور الحالية غير صحيحة', false); return; }
  if (newPass && newPass !== confirm) { showMsg('كلمة المرور الجديدة وتأكيدها غير متطابقتين', false); return; }
  if (newPass && newPass.length < 4)  { showMsg('كلمة المرور الجديدة قصيرة جداً (4 أحرف على الأقل)', false); return; }

  if (newUser) account.user = newUser;
  if (newPass) account.pass = newPass;
  saveAccounts(accounts);
  showMsg('تم تحديث بيانات الدخول بنجاح! ستحتاج لتسجيل الدخول مجدداً.', true);
  document.getElementById('sec_cur_user').value = '';
  document.getElementById('sec_new_user').value = '';
  document.getElementById('sec_cur_pass').value = '';
  document.getElementById('sec_new_pass').value = '';
  document.getElementById('sec_confirm_pass').value = '';
  renderAccounts();
}
