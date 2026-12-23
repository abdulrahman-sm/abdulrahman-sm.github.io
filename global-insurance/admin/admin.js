// =====================================================
// GLOBAL INSURANCE — ADMIN JS v2.1
// =====================================================

// --- Default credentials (overridden by localStorage) ---
const DEFAULT_USER = 'admin';
const DEFAULT_PASS = 'global2024';
const SESSION_KEY  = 'globalAdminSession';
const CREDS_KEY    = 'globalAdminCreds';

// =====================================================
// INIT
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  checkSession();
  renderServicesAdmin();
  renderWhyUsAdmin();
  renderStatsAdmin();
  loadAllForms();
  renderMessages();
  updateBadges();
});

// =====================================================
// AUTH
// =====================================================
function getCreds() {
  const saved = localStorage.getItem(CREDS_KEY);
  if (saved) return JSON.parse(saved);
  return { user: DEFAULT_USER, pass: DEFAULT_PASS };
}

function checkSession() {
  if (sessionStorage.getItem(SESSION_KEY) === 'active') showShell();
}

function doLogin() {
  const user   = document.getElementById('loginUser').value.trim();
  const pass   = document.getElementById('loginPass').value;
  const errDiv = document.getElementById('loginError');
  const creds  = getCreds();

  if (user === creds.user && pass === creds.pass) {
    sessionStorage.setItem(SESSION_KEY, 'active');
    sessionStorage.setItem('loggedUser', user);
    document.getElementById('loginOverlay').style.display = 'none';
    showShell();
    const loggedEl = document.getElementById('loggedUser');
    if (loggedEl) loggedEl.textContent = user;
    showAdminToast('مرحبًا! تم تسجيل الدخول بنجاح.', 'teal');
  } else {
    errDiv.style.display = 'block';
    errDiv.textContent   = 'اسم المستخدم أو كلمة المرور غير صحيحة.';
    document.getElementById('loginPass').value = '';
    setTimeout(() => { errDiv.style.display = 'none'; }, 3500);
  }
}

function doLogout() {
  if (!confirm('هل تريد تسجيل الخروج؟')) return;
  sessionStorage.removeItem(SESSION_KEY);
  location.reload();
}

function showShell() {
  document.getElementById('adminShell').style.display = 'flex';
  const u = sessionStorage.getItem('loggedUser') || getCreds().user;
  const el = document.getElementById('loggedUser');
  if (el) el.textContent = u;

  const secUser = document.getElementById('sec_user_display');
  if (secUser) secUser.value = getCreds().user;
}

function togglePass() {
  const inp  = document.getElementById('loginPass');
  const icon = document.getElementById('eyeIcon');
  inp.type   = inp.type === 'password' ? 'text' : 'password';
  icon.className = inp.type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
}

// =====================================================
// SAVE CREDENTIALS
// =====================================================
function saveCredentials() {
  const curPass     = document.getElementById('sec_cur_pass').value;
  const newUser     = document.getElementById('sec_new_user').value.trim();
  const newPass     = document.getElementById('sec_new_pass').value;
  const confirmPass = document.getElementById('sec_confirm_pass').value;
  const errDiv      = document.getElementById('secError');
  const creds       = getCreds();

  errDiv.style.display = 'none';

  if (curPass !== creds.pass) {
    errDiv.style.display = 'block';
    errDiv.textContent   = '✗ كلمة المرور الحالية غير صحيحة.';
    return;
  }
  if (newPass && newPass !== confirmPass) {
    errDiv.style.display = 'block';
    errDiv.textContent   = '✗ كلمة المرور الجديدة وتأكيدها غير متطابقان.';
    return;
  }
  if (newPass && newPass.length < 6) {
    errDiv.style.display = 'block';
    errDiv.textContent   = '✗ كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل.';
    return;
  }

  const updatedCreds = {
    user: newUser || creds.user,
    pass: newPass || creds.pass
  };
  localStorage.setItem(CREDS_KEY, JSON.stringify(updatedCreds));

  document.getElementById('sec_cur_pass').value     = '';
  document.getElementById('sec_new_pass').value     = '';
  document.getElementById('sec_confirm_pass').value = '';
  document.getElementById('sec_user_display').value = updatedCreds.user;

  showAdminToast('✓ تم تحديث بيانات الدخول! سيتم تسجيل الخروج الآن.', 'teal');
  setTimeout(() => {
    sessionStorage.removeItem(SESSION_KEY);
    location.reload();
  }, 2000);
}

// =====================================================
// NAVIGATION
// =====================================================
function showPage(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const pg = document.getElementById('page-' + id);
  if (pg) pg.classList.add('active');
  if (btn) btn.classList.add('active');

  const titles = {
    dashboard:   'لوحة التحكم',
    hero:        'قسم Hero (الرئيسي)',
    about:       'عن الشركة',
    services:    'الخدمات التأمينية',
    whyus:       'لماذا جلوبال',
    stats:       'الإحصائيات',
    contact_info:'معلومات التواصل',
    footer_sec:  'الفوتر',
    appearance:  'الألوان والمظهر',
    social:      'وسائل التواصل الاجتماعي',
    security:    'الأمان وكلمة المرور',
    messages:    'الرسائل الواردة',
  };
  const el = document.getElementById('pageTitle');
  if (el) el.textContent = titles[id] || '';
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// =====================================================
// LOAD ALL FORMS
// =====================================================
function loadAllForms() {
  const all = JSON.parse(localStorage.getItem('adminContent') || '{}');

  // Hero
  setVal('h_title',    all.hero_title    || '');
  setVal('h_subtitle', all.hero_subtitle || '');
  setVal('h_btn1',     all.hero_btn1     || '');
  setVal('h_btn2',     all.hero_btn2     || '');
  setVal('h_badge',    all.hero_badge    || '');
  setVal('h_title2',   all.hero_title2   || '');

  // About
  setVal('a_title',      all.about_title      || '');
  setVal('a_desc1',      all.about_desc1      || '');
  setVal('a_desc2',      all.about_desc2      || '');
  setVal('a_vision',     all.vision           || '');
  setVal('a_mission',    all.mission          || '');
  setVal('a_values',     all.values           || '');
  setVal('a_badge_num',  all.about_badge_num  || '');
  setVal('a_badge_text', all.about_badge_text || '');

  // Services section heading
  setVal('srv_title', all.services_title || '');
  setVal('srv_desc',  all.services_desc  || '');

  // Why Us
  setVal('w_title', all.why_title || '');
  setVal('w_desc',  all.why_desc  || '');

  // Contact
  setVal('c_email',        all.contact_email        || '');
  setVal('c_phone',        all.contact_phone        || '');
  setVal('c_phone2',       all.contact_phone2       || '');
  setVal('c_whatsapp',     all.contact_whatsapp     || '');
  setVal('c_addr_ar',      all.contact_addr_ar      || '');
  setVal('c_addr_en',      all.contact_addr_en      || '');
  setVal('c_hours1',       all.contact_hours1       || '');
  setVal('c_hours2',       all.contact_hours2       || '');
  setVal('c_section_title',all.contact_section_title|| '');
  setVal('c_section_desc', all.contact_section_desc || '');

  // Footer
  setVal('f_about',     all.footer_about     || '');
  setVal('f_copy',      all.footer_copy      || '');
  setVal('f_group_url', all.footer_group_url || '');
  setVal('f_address',   all.footer_address   || '');

  // Social
  setVal('s_fb', all.social_fb || '');
  setVal('s_tw', all.social_tw || '');
  setVal('s_li', all.social_li || '');
  setVal('s_wa', all.social_wa || '');

  // Appearance
  const primary   = all.primary_color   || '#48205f';
  const secondary = all.secondary_color || '#079eae';
  setVal('c_primary',       primary);
  setVal('c_primary_hex',   primary);
  setVal('c_secondary',     secondary);
  setVal('c_secondary_hex', secondary);
  const pp = document.getElementById('preview-primary');
  const ps = document.getElementById('preview-secondary');
  if (pp) pp.style.background = primary;
  if (ps) ps.style.background = secondary;
}

// =====================================================
// SAVE FUNCTIONS
// =====================================================
function mergeAndSave(updates) {
  const all = JSON.parse(localStorage.getItem('adminContent') || '{}');
  Object.assign(all, updates);
  localStorage.setItem('adminContent', JSON.stringify(all));
}

function saveHero() {
  mergeAndSave({
    hero_title:    getVal('h_title'),
    hero_subtitle: getVal('h_subtitle'),
    hero_btn1:     getVal('h_btn1'),
    hero_btn2:     getVal('h_btn2'),
    hero_badge:    getVal('h_badge'),
    hero_title2:   getVal('h_title2'),
  });
  showAdminToast('✓ تم حفظ قسم Hero!', 'teal');
}

function saveAbout() {
  mergeAndSave({
    about_title:      getVal('a_title'),
    about_desc1:      getVal('a_desc1'),
    about_desc2:      getVal('a_desc2'),
    vision:           getVal('a_vision'),
    mission:          getVal('a_mission'),
    values:           getVal('a_values'),
    about_badge_num:  getVal('a_badge_num'),
    about_badge_text: getVal('a_badge_text'),
  });
  showAdminToast('✓ تم حفظ قسم عن الشركة!', 'teal');
}

function saveServices() {
  mergeAndSave({
    services_title: getVal('srv_title'),
    services_desc:  getVal('srv_desc'),
  });
  const items = document.querySelectorAll('.service-admin-item');
  const data  = Array.from(items).map(item => ({
    title: item.querySelector('.s-title').value,
    desc:  item.querySelector('.s-desc').value,
    icon:  item.querySelector('.s-icon').value,
  }));
  localStorage.setItem('adminServices', JSON.stringify(data));
  showAdminToast('✓ تم حفظ الخدمات!', 'teal');
}

function saveWhyUs() {
  mergeAndSave({
    why_title: getVal('w_title'),
    why_desc:  getVal('w_desc'),
  });
  const items = document.querySelectorAll('.why-admin-item');
  const data  = Array.from(items).map(item => ({
    title: item.querySelector('.w-title').value,
    desc:  item.querySelector('.w-desc').value,
    icon:  item.querySelector('.w-icon').value,
  }));
  localStorage.setItem('adminWhyUs', JSON.stringify(data));
  showAdminToast('✓ تم حفظ قسم لماذا جلوبال!', 'teal');
}

function saveStats() {
  const items = document.querySelectorAll('.stat-admin-item');
  const data  = Array.from(items).map(item => ({
    num:   item.querySelector('.st-num').value,
    label: item.querySelector('.st-label').value,
    icon:  item.querySelector('.st-icon').value,
  }));
  localStorage.setItem('adminStats', JSON.stringify(data));
  showAdminToast('✓ تم حفظ الإحصائيات!', 'teal');
}

function saveContact() {
  mergeAndSave({
    contact_email:         getVal('c_email'),
    contact_phone:         getVal('c_phone'),
    contact_phone2:        getVal('c_phone2'),
    contact_whatsapp:      getVal('c_whatsapp'),
    contact_addr_ar:       getVal('c_addr_ar'),
    contact_addr_en:       getVal('c_addr_en'),
    contact_hours1:        getVal('c_hours1'),
    contact_hours2:        getVal('c_hours2'),
    contact_section_title: getVal('c_section_title'),
    contact_section_desc:  getVal('c_section_desc'),
  });
  showAdminToast('✓ تم حفظ معلومات التواصل!', 'teal');
}

function saveFooter() {
  mergeAndSave({
    footer_about:     getVal('f_about'),
    footer_copy:      getVal('f_copy'),
    footer_group_url: getVal('f_group_url'),
    footer_address:   getVal('f_address'),
  });
  showAdminToast('✓ تم حفظ الفوتر!', 'teal');
}

function saveSocial() {
  mergeAndSave({
    social_fb: getVal('s_fb'),
    social_tw: getVal('s_tw'),
    social_li: getVal('s_li'),
    social_wa: getVal('s_wa'),
  });
  showAdminToast('✓ تم حفظ وسائل التواصل الاجتماعي!', 'teal');
}

function saveAppearance() {
  mergeAndSave({
    primary_color:   getVal('c_primary'),
    secondary_color: getVal('c_secondary'),
  });
  showAdminToast('✓ تم حفظ المظهر!', 'teal');
}

function saveAllSettings() {
  saveHero(); saveAbout(); saveServices(); saveWhyUs();
  saveStats(); saveContact(); saveFooter(); saveSocial(); saveAppearance();
  setTimeout(() => showAdminToast('✓ تم حفظ جميع الإعدادات!', 'teal'), 300);
}

// =====================================================
// RENDER EDITORS
// =====================================================

// --- Services ---
const defaultServices = [
  { icon: 'fas fa-ship',           title: 'تأمين البضائع المنقولة',          desc: 'تغطية شاملة للبضائع المنقولة براً وبحراً وجواً.' },
  { icon: 'fas fa-car',            title: 'تأمين السيارات والمركبات',         desc: 'تأمين شامل أو ضد الطرف الثالث لجميع أنواع المركبات.' },
  { icon: 'fas fa-fire-extinguisher', title: 'تأمين الحريق والأخطار الإضافية', desc: 'حماية ممتلكاتك ومشروعك من مخاطر الحريق.' },
  { icon: 'fas fa-heartbeat',      title: 'تأمينات الحياة',                  desc: 'تأمين جماعي وتأمين ضد حوادث الشخصية.' },
  { icon: 'fas fa-stethoscope',    title: 'التأمين الصحي',                   desc: 'تغطية طبية شاملة للأفراد والمجموعات.' },
  { icon: 'fas fa-hard-hat',       title: 'تأمين إصابات العمل',              desc: 'حماية الموظفين وأصحاب العمل من مخاطر الإصابات.' },
  { icon: 'fas fa-briefcase',      title: 'تأمين المسئولية المهنية',          desc: 'حماية المهنيين والشركات من المطالبات.' },
  { icon: 'fas fa-balance-scale',  title: 'تأمين المسئولية العامة',           desc: 'تغطية ضد المطالبات الناشئة عن الأضرار.' },
  { icon: 'fas fa-user-shield',    title: 'تأمين خيانة الأمانة',             desc: 'حماية الشركات من خسائر الاحتيال.' },
  { icon: 'fas fa-money-bill-wave',title: 'التأمين على النقدية',              desc: 'تأمين النقد في الخزينة وأثناء النقل.' },
  { icon: 'fas fa-cogs',           title: 'التأمين الهندسي',                 desc: 'تأمين شامل للمشاريع الهندسية.' },
];

function renderServicesAdmin() {
  const saved = JSON.parse(localStorage.getItem('adminServices') || '[]');
  const list  = document.getElementById('servicesAdminList');
  if (!list) return;
  list.innerHTML = defaultServices.map((s, i) => {
    const ov = saved[i] || {};
    return `
    <div class="service-admin-item">
      <div class="service-admin-header">
        <span class="snum">${i + 1}</span>
        <span>${ov.title || s.title}</span>
        <i class="${ov.icon || s.icon}" style="color:var(--teal);margin-right:auto"></i>
      </div>
      <div class="service-admin-grid">
        <div class="form-group">
          <label>الأيقونة (Font Awesome)</label>
          <input type="text" class="s-icon" value="${ov.icon || s.icon}" placeholder="fas fa-shield-alt" />
        </div>
        <div class="form-group">
          <label>عنوان الخدمة</label>
          <input type="text" class="s-title" value="${ov.title || s.title}" />
        </div>
        <div class="form-group full" style="grid-column:1/-1">
          <label>وصف الخدمة</label>
          <textarea class="s-desc" rows="2">${ov.desc || s.desc}</textarea>
        </div>
      </div>
    </div>`;
  }).join('');
}

// --- Why Us ---
const defaultWhy = [
  { icon: 'fas fa-certificate', title: 'خبرة معتمدة',         desc: 'نستند إلى خبرة مجموعة العالمية الممتدة لأكثر من 40 عامًا.' },
  { icon: 'fas fa-headset',     title: 'دعم على مدار الساعة', desc: 'فريقنا المتخصص جاهز للإجابة على استفساراتكم في أي وقت.' },
  { icon: 'fas fa-tags',        title: 'أسعار تنافسية',       desc: 'نوفر أفضل الأسعار مع أشمل التغطيات التأمينية.' },
  { icon: 'fas fa-file-signature', title: 'سرعة في التسويات', desc: 'نضمن معالجة المطالبات بسرعة وشفافية لضمان حقوقكم.' },
  { icon: 'fas fa-shield-alt',  title: 'تغطية شاملة',         desc: 'نقدم 11 نوعًا من التأمين لتغطية جميع احتياجاتكم.' },
  { icon: 'fas fa-users',       title: 'فريق متخصص',          desc: 'خبراء تأمين يمنيون وعرب متخصصون.' },
];

function renderWhyUsAdmin() {
  const saved = JSON.parse(localStorage.getItem('adminWhyUs') || '[]');
  const list  = document.getElementById('whyAdminList');
  if (!list) return;
  list.innerHTML = defaultWhy.map((w, i) => {
    const ov = saved[i] || {};
    return `
    <div class="service-admin-item why-admin-item">
      <div class="service-admin-header">
        <span class="snum">${i + 1}</span>
        <span>${ov.title || w.title}</span>
      </div>
      <div class="service-admin-grid">
        <div class="form-group">
          <label>الأيقونة</label>
          <input type="text" class="w-icon" value="${ov.icon || w.icon}" />
        </div>
        <div class="form-group">
          <label>العنوان</label>
          <input type="text" class="w-title" value="${ov.title || w.title}" />
        </div>
        <div class="form-group full" style="grid-column:1/-1">
          <label>الوصف</label>
          <textarea class="w-desc" rows="2">${ov.desc || w.desc}</textarea>
        </div>
      </div>
    </div>`;
  }).join('');
}

// --- Stats ---
const defaultStats = [
  { num: '11',   label: 'خدمة تأمينية', icon: 'fas fa-th-large' },
  { num: '500',  label: 'عميل راضٍ',    icon: 'fas fa-smile' },
  { num: '5',    label: 'سنوات خبرة',   icon: 'fas fa-calendar-check' },
  { num: '1000', label: 'وثيقة تأمين',  icon: 'fas fa-file-alt' },
];

function renderStatsAdmin() {
  const saved = JSON.parse(localStorage.getItem('adminStats') || '[]');
  const el    = document.getElementById('statsEditor');
  if (!el) return;
  el.innerHTML = defaultStats.map((s, i) => {
    const ov = saved[i] || {};
    return `
    <div class="service-admin-item stat-admin-item" style="margin-bottom:12px">
      <div class="service-admin-header">
        <span class="snum">${i + 1}</span>
        <i class="${s.icon}" style="color:var(--teal)"></i>
        <span>${ov.label || s.label}: <strong>${ov.num || s.num}</strong></span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr 2fr;gap:12px">
        <div class="form-group">
          <label>الرقم</label>
          <input type="text" class="st-num" value="${ov.num || s.num}" />
        </div>
        <div class="form-group">
          <label>الأيقونة</label>
          <input type="text" class="st-icon" value="${ov.icon || s.icon}" />
        </div>
        <div class="form-group">
          <label>التسمية</label>
          <input type="text" class="st-label" value="${ov.label || s.label}" />
        </div>
      </div>
    </div>`;
  }).join('');
}

// =====================================================
// MESSAGES
// =====================================================
function renderMessages() {
  const msgs  = JSON.parse(localStorage.getItem('adminMessages') || '[]');
  const list  = document.getElementById('messagesList');
  const count = document.getElementById('msgCount');
  const badge = document.getElementById('msgBadge');

  if (count) count.textContent = msgs.length;
  if (badge) badge.textContent = msgs.filter(m => m.unread).length || '';

  if (!list) return;
  if (!msgs.length) {
    list.innerHTML = `<div class="empty-state"><i class="fas fa-inbox"></i><p>لا توجد رسائل بعد</p></div>`;
    return;
  }
  list.innerHTML = msgs.map((m, i) => `
    <div class="msg-item ${m.unread ? 'unread' : ''}">
      <button class="msg-delete" onclick="deleteMsg(${i})"><i class="fas fa-trash"></i></button>
      <div class="msg-header">
        <span class="msg-name"><i class="fas fa-user" style="color:var(--teal);margin-left:6px"></i>${m.name} · <a href="mailto:${m.email}">${m.email}</a></span>
        <span class="msg-time">${m.time}</span>
      </div>
      <div class="msg-subject">${m.subject || 'بدون موضوع'}</div>
      <div class="msg-body">${m.message}</div>
      ${m.service ? `<div style="margin-top:8px;font-size:0.8rem;color:var(--muted)"><i class="fas fa-tag" style="margin-left:4px;color:var(--teal)"></i>نوع التأمين: ${m.service}</div>` : ''}
    </div>
  `).join('');

  // Mark all as read
  msgs.forEach(m => m.unread = false);
  localStorage.setItem('adminMessages', JSON.stringify(msgs));
  if (badge) badge.textContent = '';
}

function deleteMsg(i) {
  const msgs = JSON.parse(localStorage.getItem('adminMessages') || '[]');
  msgs.splice(i, 1);
  localStorage.setItem('adminMessages', JSON.stringify(msgs));
  renderMessages();
  showAdminToast('تم حذف الرسالة.', '');
}

function clearMessages() {
  if (!confirm('هل تريد حذف جميع الرسائل؟')) return;
  localStorage.removeItem('adminMessages');
  renderMessages();
  showAdminToast('تم حذف جميع الرسائل.', '');
}

function updateBadges() {
  const msgs  = JSON.parse(localStorage.getItem('adminMessages') || '[]');
  const unread = msgs.filter(m => m.unread).length;
  const badge  = document.getElementById('msgBadge');
  if (badge) badge.textContent = unread || '';
}

// =====================================================
// APPEARANCE
// =====================================================
function previewColor(type, val) {
  if (type === 'primary') {
    setVal('c_primary_hex', val);
    const el = document.getElementById('preview-primary');
    if (el) el.style.background = val;
  } else {
    setVal('c_secondary_hex', val);
    const el = document.getElementById('preview-secondary');
    if (el) el.style.background = val;
  }
}

function syncColorHex(type, val) {
  if (!val.startsWith('#') || val.length !== 7) return;
  if (type === 'primary') {
    setVal('c_primary', val);
    const el = document.getElementById('preview-primary');
    if (el) el.style.background = val;
  } else {
    setVal('c_secondary', val);
    const el = document.getElementById('preview-secondary');
    if (el) el.style.background = val;
  }
}

function applyPreset(primary, secondary) {
  setVal('c_primary', primary);     setVal('c_primary_hex', primary);
  setVal('c_secondary', secondary); setVal('c_secondary_hex', secondary);
  const pp = document.getElementById('preview-primary');
  const ps = document.getElementById('preview-secondary');
  if (pp) pp.style.background = primary;
  if (ps) ps.style.background = secondary;
  showAdminToast('تم تطبيق اللون. اضغط "حفظ المظهر" للحفظ.', 'teal');
}

function resetColors() {
  applyPreset('#48205f', '#079eae');
  const all = JSON.parse(localStorage.getItem('adminContent') || '{}');
  delete all.primary_color; delete all.secondary_color;
  localStorage.setItem('adminContent', JSON.stringify(all));
  showAdminToast('✓ تم استعادة الألوان الافتراضية!', 'teal');
}

// =====================================================
// RESET ALL
// =====================================================
function resetAll() {
  if (!confirm('تحذير! سيتم حذف جميع التغييرات وإعادة الموقع لحالته الأصلية. هل تريد المتابعة؟')) return;
  ['adminContent','adminServices','adminWhyUs','adminStats'].forEach(k => localStorage.removeItem(k));
  loadAllForms(); renderServicesAdmin(); renderWhyUsAdmin(); renderStatsAdmin();
  showAdminToast('✓ تم إعادة ضبط جميع الإعدادات.', '');
}

// =====================================================
// TOAST & HELPERS
// =====================================================
function showAdminToast(msg, type = '') {
  const toast = document.getElementById('adminToast');
  if (!toast) return;
  toast.textContent = msg;
  toast.className   = 'admin-toast show' + (type ? ' ' + type : '');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => { toast.className = 'admin-toast'; }, 3500);
}

function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
}

function setVal(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val;
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = 'none';
}

// Listen for new messages from main site
window.addEventListener('storage', e => {
  if (e.key === 'newContactMessage') {
    renderMessages();
    updateBadges();
  }
});
