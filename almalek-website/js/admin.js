// ============================================================================
// AL-MALEK ADMIN CMS — DASHBOARD CONTROLLER
// ============================================================================

(function () {
  let draftData = getCmsData();
  let currentTab = 'dashboard';

  const TAB_TITLES = {
    dashboard: 'نظرة عامة على الموقع',
    appearance: 'الشعار والألوان وإظهار الأقسام',
    site: 'بيانات الشركة والفروع والتواصل',
    hero: 'السلايدر الرئيسي والإحصائيات',
    services: 'القطاعات والخدمات',
    about: 'من نحن، كلمة رئيس مجلس الإدارة والمحطات',
    medical: 'الأجهزة والمستلزمات الطبية',
    agencies: 'الوكالات الدوائية ومستحضرات التجميل',
    partners: 'شراكة IDA والشركاء الدوليين',
    news: 'الأخبار والمستجدات',
    inbox: 'رسائل واستفسارات العملاء',
    settings: 'إعدادات الأمان والنسخ الاحتياطي'
  };

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function toast(msg) {
    const el = document.getElementById('adminToast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(() => {
      el.hidden = true;
    }, 3200);
  }

  function setByPath(obj, path, value) {
    const parts = path.split('.');
    let cur = obj;
    for (let i = 0; i < parts.length - 1; i += 1) {
      const k = parts[i];
      if (cur[k] == null || typeof cur[k] !== 'object') cur[k] = {};
      cur = cur[k];
    }
    cur[parts[parts.length - 1]] = value;
  }

  function getByPath(obj, path) {
    return path.split('.').reduce((acc, k) => (acc != null ? acc[k] : undefined), obj);
  }

  // Compress uploaded image smoothly so localStorage stays lightweight
  function handleImageUpload(file, callback) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (file.type === 'image/svg+xml' || file.size < 90 * 1024) {
        callback(result);
        return;
      }
      const img = new Image();
      img.onload = () => {
        const maxW = 1200;
        let w = img.width;
        let h = img.height;
        if (w > maxW) {
          h = Math.round((h * maxW) / w);
          w = maxW;
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
        callback(canvas.toDataURL(mime, 0.82));
      };
      img.onerror = () => callback(result);
      img.src = result;
    };
    reader.readAsDataURL(file);
  }

  function imgField(label, path) {
    const val = getByPath(draftData, path) || '';
    return `
      <div class="field">
        <label>${label}</label>
        <div class="img-upload-box">
          <img src="${esc(val)}" alt="preview" class="img-preview" data-preview="${esc(path)}" />
          <div class="upload-controls">
            <input type="text" data-bind="${esc(path)}" value="${esc(val)}" placeholder="assets/images/..." />
            <label class="file-label">
              <i class="bx bx-upload"></i> رفع صورة من جهازك
              <input type="file" accept="image/*" data-upload="${esc(path)}" />
            </label>
          </div>
        </div>
      </div>`;
  }

  function biInput(label, path, isTextarea) {
    const ar = getByPath(draftData, `${path}.ar`) || '';
    const en = getByPath(draftData, `${path}.en`) || '';
    const elAr = isTextarea
      ? `<textarea rows="3" data-bind="${esc(path)}.ar">${esc(ar)}</textarea>`
      : `<input type="text" data-bind="${esc(path)}.ar" value="${esc(ar)}" />`;
    const elEn = isTextarea
      ? `<textarea rows="3" dir="ltr" data-bind="${esc(path)}.en">${esc(en)}</textarea>`
      : `<input type="text" dir="ltr" data-bind="${esc(path)}.en" value="${esc(en)}" />`;

    return `
      <div class="grid-2">
        <div class="field"><label>${label} (عربي)</label>${elAr}</div>
        <div class="field"><label>${label} (English)</label>${elEn}</div>
      </div>`;
  }

  function updateInboxBadge() {
    const unread = getInboxMessages().filter((m) => !m.read).length;
    const badge = document.getElementById('inboxBadge');
    if (!badge) return;
    badge.textContent = unread;
    badge.hidden = unread === 0;
  }

  function isAuthenticated() {
    return sessionStorage.getItem(CMS_SESSION_KEY) === '1';
  }

  function commitSave() {
    if (!isAuthenticated()) return;
    saveCmsData(draftData);
    toast('تم حفظ جميع التغييرات وتحديث الموقع فوراً ✓');
  }

  // --------------------------------------------------------------------------
  // Tab Renderers
  // --------------------------------------------------------------------------
  function renderDashboard() {
    const inbox = getInboxMessages();
    const unread = inbox.filter((m) => !m.read).length;
    return `
      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-icon"><i class="bx bxs-vial"></i></div><div><strong>${draftData.medicalProducts.length}</strong><span>الأجهزة الطبية</span></div></div>
        <div class="kpi-card"><div class="kpi-icon"><i class="bx bxs-capsule"></i></div><div><strong>${draftData.agencies.length}</strong><span>الوكالات العالمية</span></div></div>
        <div class="kpi-card"><div class="kpi-icon"><i class="bx bxs-globe"></i></div><div><strong>${draftData.partners.length}</strong><span>الشركاء الدوليون</span></div></div>
        <div class="kpi-card"><div class="kpi-icon"><i class="bx bxs-inbox"></i></div><div><strong>${inbox.length} (${unread} جديد)</strong><span>رسائل العملاء</span></div></div>
      </div>

      <div class="panel-card">
        <div class="panel-head"><h3>مرحباً بك في لوحة التحكم المخفية لشركة الملك</h3></div>
        <p style="color:#475569; margin-bottom:16px;">
          يمكنك من هنا تعديل كل جزء في الموقع باللغتين العربية والإنجليزية: الشعار، الألوان، السلايدر، القطاعات، كلمة رئيس مجلس الإدارة، الأجهزة الطبية، الوكالات، الشركاء، الأخبار، وبيانات التواصل.
          جميع التغييرات تُحفظ وتظهر مباشرة في الموقع الرئيسي.
        </p>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          <button type="button" class="btn-admin btn-admin-primary" onclick="window.__adminNav('appearance')"><i class="bx bxs-palette"></i> تعديل الشعار والألوان</button>
          <button type="button" class="btn-admin btn-admin-outline" onclick="window.__adminNav('medical')"><i class="bx bxs-vial"></i> إدارة الأجهزة الطبية</button>
          <button type="button" class="btn-admin btn-admin-outline" onclick="window.__adminNav('agencies')"><i class="bx bxs-capsule"></i> إدارة الوكالات</button>
          <button type="button" class="btn-admin btn-admin-outline" onclick="window.__adminNav('inbox')"><i class="bx bxs-inbox"></i> عرض رسائل العملاء</button>
        </div>
      </div>`;
  }

  function renderAppearance() {
    const app = draftData.appearance;
    const vis = draftData.visibility;
    const sections = [
      ['hero', 'السلايدر الرئيسي'],
      ['stats', 'شريط الإحصائيات'],
      ['services', 'القطاعات والخدمات'],
      ['about', 'من نحن وكلمة الرئيس'],
      ['milestones', 'محطات النمو التاريخية'],
      ['medical', 'الأجهزة الطبية'],
      ['pharma', 'الوكالات الدوائية والتجميل'],
      ['ida', 'مؤسسة IDA'],
      ['partners', 'الشركاء الدوليون'],
      ['news', 'الأخبار والمستجدات'],
      ['contact', 'الفروع ونموذج التواصل']
    ];
    return `
      <div class="panel-card">
        <div class="panel-head"><h3>الشعار والهوية البصرية</h3></div>
        <div class="grid-2">
          ${imgField('شعار الهيدر الرئيسي', 'appearance.logoUrl')}
          ${imgField('شعار الفوتر (المربع)', 'appearance.footerLogoUrl')}
        </div>
        <div class="grid-3" style="margin-top:16px;">
          <div class="field">
            <label>اللون الأساسي (Brand)</label>
            <input type="color" data-bind="appearance.primaryColor" value="${esc(app.primaryColor)}" style="height:44px; padding:4px;" />
          </div>
          <div class="field">
            <label>اللون الكحلي الداكن (Navy)</label>
            <input type="color" data-bind="appearance.navyColor" value="${esc(app.navyColor)}" style="height:44px; padding:4px;" />
          </div>
          <div class="field">
            <label>اللغة الافتراضية عند فتح الموقع</label>
            <select data-bind="appearance.defaultLang">
              <option value="ar" ${app.defaultLang === 'ar' ? 'selected' : ''}>العربية (RTL)</option>
              <option value="en" ${app.defaultLang === 'en' ? 'selected' : ''}>English (LTR)</option>
            </select>
          </div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head"><h3>إظهار أو إخفاء أقسام الموقع</h3></div>
        <div class="toggle-grid">
          ${sections
            .map(
              ([k, label]) => `
            <label class="toggle-row">
              <span>${label}</span>
              <input type="checkbox" data-check="visibility.${k}" ${vis[k] !== false ? 'checked' : ''} />
            </label>`
            )
            .join('')}
        </div>
      </div>`;
  }

  function renderSite() {
    return `
      <div class="panel-card">
        <div class="panel-head"><h3>البيانات الأساسية للشركة</h3></div>
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${biInput('اسم الشركة الكامل', 'site.companyName', false)}
          ${biInput('الاسم المختصر', 'site.shortName', false)}
          ${biInput('الوصف المختصر (Tagline)', 'site.tagline', false)}
          ${biInput('نص حقوق النشر (الفوتر)', 'site.copyright', false)}
          ${biInput('سطر المطور (أسفل الموقع)', 'site.developerCredit', false)}
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head"><h3>الفروع ومعلومات التواصل</h3></div>
        <div class="grid-2" style="margin-bottom:14px;">
          <div class="field"><label>البريد الإلكتروني الرسمي</label><input type="email" dir="ltr" data-bind="site.email" value="${esc(draftData.site.email)}" /></div>
          <div class="field"><label>البريد الثانوي</label><input type="email" dir="ltr" data-bind="site.secondaryEmail" value="${esc(draftData.site.secondaryEmail)}" /></div>
          <div class="field"><label>هاتف فرع صنعاء</label><input type="text" dir="ltr" data-bind="site.sanaaPhone" value="${esc(draftData.site.sanaaPhone)}" /></div>
          <div class="field"><label>هاتف فرع عدن</label><input type="text" dir="ltr" data-bind="site.adenPhone" value="${esc(draftData.site.adenPhone)}" /></div>
        </div>
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${biInput('عنوان فرع صنعاء', 'site.sanaaAddress', false)}
          ${biInput('عنوان فرع عدن', 'site.adenAddress', false)}
          ${biInput('ساعات العمل', 'site.workingHours', false)}
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head"><h3>روابط التواصل الاجتماعي</h3></div>
        <div class="grid-2">
          <div class="field"><label>Facebook</label><input type="url" dir="ltr" data-bind="site.social.facebook" value="${esc(draftData.site.social.facebook)}" /></div>
          <div class="field"><label>Twitter / X</label><input type="url" dir="ltr" data-bind="site.social.twitter" value="${esc(draftData.site.social.twitter)}" /></div>
          <div class="field"><label>Instagram</label><input type="url" dir="ltr" data-bind="site.social.instagram" value="${esc(draftData.site.social.instagram)}" /></div>
          <div class="field"><label>YouTube</label><input type="url" dir="ltr" data-bind="site.social.youtube" value="${esc(draftData.site.social.youtube)}" /></div>
          <div class="field"><label>Telegram</label><input type="url" dir="ltr" data-bind="site.social.telegram" value="${esc(draftData.site.social.telegram)}" /></div>
        </div>
      </div>`;
  }

  function renderHero() {
    return `
      <div class="panel-card">
        <div class="panel-head">
          <h3>شرائح السلايدر الرئيسي</h3>
          <button type="button" class="btn-admin btn-admin-primary btn-sm" id="addSlideBtn"><i class="bx bx-plus"></i> إضافة شريحة</button>
        </div>
        <div class="repeater-list">
          ${draftData.heroSlides
            .map(
              (sl, i) => `
            <div class="repeater-item">
              <div class="repeater-top">
                <strong>شريحة #${i + 1}</strong>
                <button type="button" class="btn-admin btn-admin-danger btn-sm" data-del="heroSlides" data-idx="${i}"><i class="bx bx-trash"></i> حذف</button>
              </div>
              ${biInput('الشارة العلوية', `heroSlides.${i}.badge`, false)}
              ${biInput('العنوان الرئيسي', `heroSlides.${i}.title`, false)}
              ${biInput('النص الفرعي', `heroSlides.${i}.subtitle`, true)}
              <div class="grid-2">
                ${biInput('نص الزر', `heroSlides.${i}.ctaText`, false)}
              </div>
              <div class="field"><label>رابط الزر</label><input type="text" dir="ltr" data-bind="heroSlides.${i}.ctaLink" value="${esc(sl.ctaLink)}" /></div>
              ${imgField('صورة الخلفية', `heroSlides.${i}.image`)}
            </div>`
            )
            .join('')}
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head"><h3>شريط الإحصائيات السريع</h3></div>
        <div class="repeater-list">
          ${draftData.stats
            .map(
              (st, i) => `
            <div class="repeater-item">
              <div class="grid-2">
                <div class="field"><label>الرقم / القيمة</label><input type="text" dir="ltr" data-bind="stats.${i}.value" value="${esc(st.value)}" /></div>
                <div class="field"><label>أيقونة Boxicon</label><input type="text" dir="ltr" data-bind="stats.${i}.icon" value="${esc(st.icon)}" /></div>
              </div>
              ${biInput('التسمية', `stats.${i}.label`, false)}
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  function renderServices() {
    return `
      <div class="panel-card">
        <div class="panel-head">
          <h3>القطاعات والخدمات الرئيسية</h3>
          <button type="button" class="btn-admin btn-admin-primary btn-sm" id="addServiceBtn"><i class="bx bx-plus"></i> إضافة قطاع</button>
        </div>
        <div class="repeater-list">
          ${draftData.services
            .map(
              (srv, i) => `
            <div class="repeater-item">
              <div class="repeater-top">
                <strong>${esc(srv.title.ar || srv.title.en)}</strong>
                <button type="button" class="btn-admin btn-admin-danger btn-sm" data-del="services" data-idx="${i}"><i class="bx bx-trash"></i> حذف</button>
              </div>
              ${biInput('وسم القطاع', `services.${i}.tag`, false)}
              ${biInput('اسم القطاع', `services.${i}.title`, false)}
              ${biInput('وصف القطاع', `services.${i}.description`, true)}
              ${imgField('صورة القطاع', `services.${i}.image`)}
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  function renderAbout() {
    return `
      <div class="panel-card">
        <div class="panel-head"><h3>من نحن، الرؤية، الرسالة، والقيم</h3></div>
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${biInput('العنوان الفرعي', 'about.subtitle', false)}
          ${biInput('العنوان الرئيسي', 'about.title', false)}
          ${biInput('نبذة عن الشركة', 'about.description', true)}
          ${biInput('الرؤية', 'about.vision', true)}
          ${biInput('الرسالة', 'about.mission', true)}
          ${biInput('القيم', 'about.values', true)}
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head"><h3>كلمة رئيس مجلس الإدارة</h3></div>
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${biInput('عنوان الشارة', 'about.chairmanLabel', false)}
          ${biInput('الاسم / المنصب', 'about.chairmanName', false)}
          ${biInput('نص الكلمة', 'about.chairmanMessage', true)}
          ${imgField('صورة رئيس مجلس الإدارة', 'about.chairmanImage')}
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head">
          <h3>محطات النمو التاريخية</h3>
          <button type="button" class="btn-admin btn-admin-primary btn-sm" id="addMilestoneBtn"><i class="bx bx-plus"></i> إضافة محطة</button>
        </div>
        <div class="repeater-list">
          ${draftData.milestones
            .map(
              (ms, i) => `
            <div class="repeater-item">
              <div class="repeater-top">
                <strong>سنة ${esc(ms.year)}</strong>
                <button type="button" class="btn-admin btn-admin-danger btn-sm" data-del="milestones" data-idx="${i}"><i class="bx bx-trash"></i> حذف</button>
              </div>
              <div class="field"><label>السنة</label><input type="text" dir="ltr" data-bind="milestones.${i}.year" value="${esc(ms.year)}" /></div>
              ${biInput('عنوان المحطة', `milestones.${i}.title`, false)}
              ${biInput('وصف المحطة', `milestones.${i}.description`, true)}
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  function renderMedical() {
    return `
      <div class="panel-card">
        <div class="panel-head">
          <h3>الأجهزة التشخيصية والمختبرات الطبية</h3>
          <button type="button" class="btn-admin btn-admin-primary btn-sm" id="addMedicalBtn"><i class="bx bx-plus"></i> إضافة جهاز جديد</button>
        </div>
        <div class="repeater-list">
          ${draftData.medicalProducts
            .map(
              (dev, i) => `
            <div class="repeater-item">
              <div class="repeater-top">
                <strong>${esc(dev.name.ar || dev.name.en)}</strong>
                <button type="button" class="btn-admin btn-admin-danger btn-sm" data-del="medicalProducts" data-idx="${i}"><i class="bx bx-trash"></i> حذف</button>
              </div>
              <div class="field"><label>الشركة المصنعة (Brand)</label><input type="text" dir="ltr" data-bind="medicalProducts.${i}.brand" value="${esc(dev.brand)}" /></div>
              ${biInput('اسم الجهاز', `medicalProducts.${i}.name`, false)}
              ${biInput('التصنيف', `medicalProducts.${i}.category`, false)}
              ${biInput('الوصف المختصر', `medicalProducts.${i}.summary`, true)}
              <div class="grid-2">
                <div class="field"><label>المواصفات (عربي — سطر لكل ميزة)</label><textarea rows="4" data-specs="${i}.ar">${esc((dev.specs?.ar || []).join('\n'))}</textarea></div>
                <div class="field"><label>Specs (English — one per line)</label><textarea rows="4" dir="ltr" data-specs="${i}.en">${esc((dev.specs?.en || []).join('\n'))}</textarea></div>
              </div>
              ${imgField('صورة الجهاز', `medicalProducts.${i}.image`)}
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  function renderAgencies() {
    return `
      <div class="panel-card">
        <div class="panel-head">
          <h3>الوكالات الدوائية ومستحضرات التجميل والعناية</h3>
          <button type="button" class="btn-admin btn-admin-primary btn-sm" id="addAgencyBtn"><i class="bx bx-plus"></i> إضافة وكالة</button>
        </div>
        <div class="repeater-list">
          ${draftData.agencies
            .map(
              (ag, i) => `
            <div class="repeater-item">
              <div class="repeater-top">
                <strong>${esc(ag.name)}</strong>
                <button type="button" class="btn-admin btn-admin-danger btn-sm" data-del="agencies" data-idx="${i}"><i class="bx bx-trash"></i> حذف</button>
              </div>
              <div class="grid-2">
                <div class="field"><label>اسم الوكالة</label><input type="text" dir="ltr" data-bind="agencies.${i}.name" value="${esc(ag.name)}" /></div>
                <div class="field">
                  <label>التصنيف</label>
                  <select data-bind="agencies.${i}.category">
                    <option value="pharma" ${ag.category === 'pharma' ? 'selected' : ''}>أدوية (Pharmaceuticals)</option>
                    <option value="medical" ${ag.category === 'medical' ? 'selected' : ''}>مستلزمات جراحية (Surgical)</option>
                    <option value="beauty" ${ag.category === 'beauty' ? 'selected' : ''}>تجميل وعناية (Beauty)</option>
                  </select>
                </div>
              </div>
              ${biInput('نبذة التخصص', `agencies.${i}.note`, false)}
              ${imgField('شعار الوكالة', `agencies.${i}.logo`)}
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  function renderPartners() {
    return `
      <div class="panel-card">
        <div class="panel-head"><h3>قسم شراكة مؤسسة IDA</h3></div>
        <div style="display:flex; flex-direction:column; gap:14px;">
          ${biInput('الشارة', 'ida.badge', false)}
          ${biInput('العنوان', 'ida.title', false)}
          ${biInput('الوصف', 'ida.description', true)}
          ${imgField('صورة مؤسسة IDA', 'ida.image')}
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head">
          <h3>المنظمات والشركاء الدوليون</h3>
          <button type="button" class="btn-admin btn-admin-primary btn-sm" id="addPartnerBtn"><i class="bx bx-plus"></i> إضافة شريك</button>
        </div>
        <div class="repeater-list">
          ${draftData.partners
            .map(
              (pt, i) => `
            <div class="repeater-item">
              <div class="repeater-top">
                <strong>${esc(pt.name)}</strong>
                <button type="button" class="btn-admin btn-admin-danger btn-sm" data-del="partners" data-idx="${i}"><i class="bx bx-trash"></i> حذف</button>
              </div>
              <div class="field"><label>اسم الشريك / المنظمة</label><input type="text" dir="ltr" data-bind="partners.${i}.name" value="${esc(pt.name)}" /></div>
              ${imgField('شعار الشريك', `partners.${i}.logo`)}
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  function renderNews() {
    return `
      <div class="panel-card">
        <div class="panel-head">
          <h3>الأخبار والمستجدات</h3>
          <button type="button" class="btn-admin btn-admin-primary btn-sm" id="addNewsBtn"><i class="bx bx-plus"></i> إضافة خبر</button>
        </div>
        <div class="repeater-list">
          ${draftData.news
            .map(
              (nw, i) => `
            <div class="repeater-item">
              <div class="repeater-top">
                <strong>${esc(nw.title.ar || nw.title.en)}</strong>
                <button type="button" class="btn-admin btn-admin-danger btn-sm" data-del="news" data-idx="${i}"><i class="bx bx-trash"></i> حذف</button>
              </div>
              <div class="field"><label>التاريخ</label><input type="date" dir="ltr" data-bind="news.${i}.date" value="${esc(nw.date)}" /></div>
              ${biInput('التصنيف / الوسم', `news.${i}.tag`, false)}
              ${biInput('عنوان الخبر', `news.${i}.title`, false)}
              ${biInput('ملخص الخبر', `news.${i}.summary`, true)}
              ${imgField('صورة الخبر', `news.${i}.image`)}
            </div>`
            )
            .join('')}
        </div>
      </div>`;
  }

  function renderInbox() {
    const msgs = getInboxMessages();
    return `
      <div class="panel-card">
        <div class="panel-head">
          <h3>الرسائل الواردة من نموذج الموقع (${msgs.length})</h3>
          ${msgs.length ? '<button type="button" class="btn-admin btn-admin-danger btn-sm" id="clearInboxBtn"><i class="bx bx-trash"></i> مسح الكل</button>' : ''}
        </div>
        ${
          msgs.length === 0
            ? '<p style="color:#64748b;">لا توجد رسائل واردة حتى الآن. أي رسالة يرسلها الزوار من نموذج التواصل في الموقع ستظهر هنا تلقائياً.</p>'
            : `<div class="repeater-list">${msgs
                .map(
                  (m, idx) => `
              <div class="inbox-item ${m.read ? '' : 'unread'}">
                <div class="inbox-meta">
                  <strong>${esc(m.name)} ${m.org ? `(${esc(m.org)})` : ''}</strong>
                  <span>${new Date(m.createdAt).toLocaleString('ar-YE')}</span>
                </div>
                <div style="font-size:0.86rem; color:#475569;">
                  البريد: <a href="mailto:${esc(m.email)}" style="color:#da1e48;">${esc(m.email)}</a>
                  ${m.phone ? ` | الهاتف: <span dir="ltr">${esc(m.phone)}</span>` : ''}
                  | القطاع: <strong>${esc(m.sector)}</strong>
                </div>
                <p style="background:#f1f5f9; padding:10px 12px; border-radius:8px; font-size:0.92rem;">${esc(m.message)}</p>
                <div style="display:flex; gap:8px;">
                  ${!m.read ? `<button type="button" class="btn-admin btn-admin-outline btn-sm" data-mark-read="${idx}">تحديد كمقروء</button>` : ''}
                  <button type="button" class="btn-admin btn-admin-danger btn-sm" data-del-msg="${idx}">حذف</button>
                </div>
              </div>`
                )
                .join('')}</div>`
        }
      </div>`;
  }

  function renderSettings() {
    const auth = getAdminAuth();
    return `
      <div class="panel-card">
        <div class="panel-head"><h3>تغيير بيانات دخول الأدمن</h3></div>
        <form id="authUpdateForm" class="grid-2">
          <div class="field"><label>اسم المستخدم الجديد</label><input type="text" id="newAdminUser" value="${esc(auth.username)}" required /></div>
          <div class="field"><label>كلمة المرور الجديدة</label><input type="password" id="newAdminPass" placeholder="أدخل كلمة مرور جديدة" required /></div>
          <div style="grid-column: 1 / -1;">
            <button type="submit" class="btn-admin btn-admin-primary"><i class="bx bx-lock"></i> تحديث بيانات الدخول</button>
          </div>
        </form>
      </div>

      <div class="panel-card">
        <div class="panel-head"><h3>النسخ الاحتياطي واستعادة الإعدادات</h3></div>
        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <button type="button" class="btn-admin btn-admin-outline" id="exportJsonBtn"><i class="bx bx-download"></i> تصدير نسخة احتياطية (JSON)</button>
          <label class="btn-admin btn-admin-outline" style="cursor:pointer;">
            <i class="bx bx-upload"></i> استيراد نسخة (JSON)
            <input type="file" accept="application/json" id="importJsonInput" hidden />
          </label>
          <button type="button" class="btn-admin btn-admin-danger" id="resetFactoryBtn"><i class="bx bx-reset"></i> استعادة المحتوى الافتراضي</button>
        </div>
      </div>`;
  }

  const RENDERERS = {
    dashboard: renderDashboard,
    appearance: renderAppearance,
    site: renderSite,
    hero: renderHero,
    services: renderServices,
    about: renderAbout,
    medical: renderMedical,
    agencies: renderAgencies,
    partners: renderPartners,
    news: renderNews,
    inbox: renderInbox,
    settings: renderSettings
  };

  function switchTab(tab) {
    if (!isAuthenticated()) return;
    currentTab = tab;
    document.querySelectorAll('.snav').forEach((b) => {
      b.classList.toggle('active', b.dataset.tab === tab);
    });
    document.getElementById('currentTabTitle').textContent = TAB_TITLES[tab] || 'لوحة التحكم';
    const content = document.getElementById('adminContent');
    content.innerHTML = (RENDERERS[tab] || renderDashboard)();
    document.getElementById('adminSidebar')?.classList.remove('open');
    bindDynamicTabControls();
  }
  window.__adminNav = switchTab;

  function bindDynamicTabControls() {
    const content = document.getElementById('adminContent');

    // Text/Select/Color inputs
    content.querySelectorAll('[data-bind]').forEach((el) => {
      el.addEventListener('input', () => {
        setByPath(draftData, el.dataset.bind, el.value);
      });
      el.addEventListener('change', () => {
        setByPath(draftData, el.dataset.bind, el.value);
        if (el.dataset.bind.includes('image') || el.dataset.bind.includes('logo') || el.dataset.bind.includes('Image')) {
          const prev = content.querySelector(`[data-preview="${el.dataset.bind}"]`);
          if (prev) prev.src = el.value;
        }
      });
    });

    // Checkboxes
    content.querySelectorAll('[data-check]').forEach((el) => {
      el.addEventListener('change', () => {
        setByPath(draftData, el.dataset.check, el.checked);
      });
    });

    // Medical specs lines
    content.querySelectorAll('[data-specs]').forEach((el) => {
      el.addEventListener('input', () => {
        const [idx, lang] = el.dataset.specs.split('.');
        const lines = el.value
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean);
        draftData.medicalProducts[Number(idx)].specs[lang] = lines;
      });
    });

    // Local image file uploads
    content.querySelectorAll('[data-upload]').forEach((input) => {
      input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        const path = input.dataset.upload;
        handleImageUpload(file, (dataUrl) => {
          setByPath(draftData, path, dataUrl);
          const textInput = content.querySelector(`[data-bind="${path}"]`);
          const prevImg = content.querySelector(`[data-preview="${path}"]`);
          if (textInput) textInput.value = dataUrl;
          if (prevImg) prevImg.src = dataUrl;
          toast('تم رفع الصورة بنجاح — اضغط "حفظ التغييرات" لاعتمادها');
        });
      });
    });

    // Delete repeater item
    content.querySelectorAll('[data-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const listName = btn.dataset.del;
        const idx = Number(btn.dataset.idx);
        draftData[listName].splice(idx, 1);
        switchTab(currentTab);
      });
    });

    // Add buttons
    document.getElementById('addSlideBtn')?.addEventListener('click', () => {
      draftData.heroSlides.push({
        id: 'slide-' + Date.now(),
        badge: { ar: 'شريحة جديدة', en: 'New Highlight' },
        title: { ar: 'عنوان الشريحة الجديدة', en: 'New Slide Headline' },
        subtitle: { ar: 'وصف مختصر يظهر أسفل العنوان.', en: 'Short descriptive subtitle text.' },
        ctaText: { ar: 'اعرف المزيد', en: 'Learn More' },
        ctaLink: '#services',
        image: 'assets/images/generated/hero-medical.jpg'
      });
      switchTab('hero');
    });

    document.getElementById('addServiceBtn')?.addEventListener('click', () => {
      draftData.services.push({
        id: 'srv-' + Date.now(),
        tag: { ar: 'قطاع جديد', en: 'New Sector' },
        title: { ar: 'عنوان القطاع', en: 'Sector Title' },
        description: { ar: 'وصف تفصيلي للخدمات المقدمة في هذا القطاع.', en: 'Detailed description of services in this sector.' },
        image: 'assets/images/generated/hero-pharma.jpg',
        icon: 'bx-plus-medical',
        link: '#contact'
      });
      switchTab('services');
    });

    document.getElementById('addMilestoneBtn')?.addEventListener('click', () => {
      draftData.milestones.push({
        id: 'ms-' + Date.now(),
        year: '2026',
        title: { ar: 'إنجاز جديد', en: 'New Milestone' },
        description: { ar: 'وصف الإنجاز التاريخي للشركة.', en: 'Milestone description.' }
      });
      switchTab('about');
    });

    document.getElementById('addMedicalBtn')?.addEventListener('click', () => {
      draftData.medicalProducts.push({
        id: 'med-' + Date.now(),
        name: { ar: 'جهاز مخبري جديد', en: 'New Diagnostic Device' },
        brand: 'HORIBA / YHLO',
        category: { ar: 'جهاز تحليل', en: 'Analyzer' },
        image: 'assets/images/medical/Pentra-XL80.png',
        summary: { ar: 'وصف مختصر للجهاز الطبي.', en: 'Short summary of the diagnostic device.' },
        specs: { ar: ['ميزة 1', 'ميزة 2'], en: ['Feature 1', 'Feature 2'] }
      });
      switchTab('medical');
    });

    document.getElementById('addAgencyBtn')?.addEventListener('click', () => {
      draftData.agencies.push({
        id: 'ag-' + Date.now(),
        name: 'New Partner Brand',
        category: 'pharma',
        logo: 'assets/images/pharma/aci.png',
        note: { ar: 'أدوية متخصصة', en: 'Specialty Pharma' }
      });
      switchTab('agencies');
    });

    document.getElementById('addPartnerBtn')?.addEventListener('click', () => {
      draftData.partners.push({
        id: 'pt-' + Date.now(),
        name: 'New Organization',
        logo: 'assets/images/partners/who.png'
      });
      switchTab('partners');
    });

    document.getElementById('addNewsBtn')?.addEventListener('click', () => {
      draftData.news.unshift({
        id: 'nw-' + Date.now(),
        date: new Date().toISOString().slice(0, 10),
        tag: { ar: 'أخبار الشركة', en: 'Company News' },
        title: { ar: 'عنوان الخبر الجديد', en: 'New Update Headline' },
        summary: { ar: 'تفاصيل الخبر تظهر هنا...', en: 'News summary goes here...' },
        image: 'assets/images/generated/hero-medical.jpg'
      });
      switchTab('news');
    });

    // Inbox actions
    content.querySelectorAll('[data-mark-read]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = getInboxMessages();
        const i = Number(btn.dataset.markRead);
        if (list[i]) list[i].read = true;
        localStorage.setItem(CMS_INBOX_KEY, JSON.stringify(list));
        updateInboxBadge();
        switchTab('inbox');
      });
    });

    content.querySelectorAll('[data-del-msg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const list = getInboxMessages();
        list.splice(Number(btn.dataset.delMsg), 1);
        localStorage.setItem(CMS_INBOX_KEY, JSON.stringify(list));
        updateInboxBadge();
        switchTab('inbox');
      });
    });

    document.getElementById('clearInboxBtn')?.addEventListener('click', () => {
      if (confirm('هل تريد حذف جميع رسائل العملاء؟')) {
        localStorage.setItem(CMS_INBOX_KEY, '[]');
        updateInboxBadge();
        switchTab('inbox');
      }
    });

    // Settings
    document.getElementById('authUpdateForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const username = document.getElementById('newAdminUser').value.trim();
      const password = document.getElementById('newAdminPass').value;
      if (!username || !password) return;
      saveAdminAuth({ username, password });
      toast('تم تحديث اسم المستخدم وكلمة المرور بنجاح');
    });

    document.getElementById('exportJsonBtn')?.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(draftData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `almalek-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('importJsonInput')?.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          draftData = deepMerge(deepClone(DEFAULT_CMS_DATA), parsed);
          commitSave();
          switchTab('dashboard');
        } catch {
          toast('ملف JSON غير صالح');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('resetFactoryBtn')?.addEventListener('click', () => {
      if (confirm('هل أنت متأكد من استعادة كافة بيانات الموقع للافتراضية؟')) {
        draftData = resetCmsData();
        toast('تمت استعادة الإعدادات الافتراضية');
        switchTab('dashboard');
      }
    });
  }

  // --------------------------------------------------------------------------
  // Auth & Boot
  // --------------------------------------------------------------------------
  function showApp() {
    if (!isAuthenticated()) return;
    document.getElementById('loginScreen').hidden = true;
    document.getElementById('adminApp').hidden = false;
    updateInboxBadge();
    switchTab('dashboard');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const logoUrl = draftData.appearance?.logoUrl;
    if (logoUrl) {
      document.getElementById('loginLogo').src = logoUrl;
      document.getElementById('sidebarLogo').src = logoUrl;
    }

    if (isAuthenticated()) {
      showApp();
    } else {
      document.getElementById('loginScreen').hidden = false;
      document.getElementById('adminApp').hidden = true;
    }

    document.getElementById('togglePassBtn')?.addEventListener('click', () => {
      const passEl = document.getElementById('loginPass');
      passEl.type = passEl.type === 'password' ? 'text' : 'password';
    });

    document.getElementById('loginForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const u = document.getElementById('loginUser').value.trim();
      const p = document.getElementById('loginPass').value;
      const auth = getAdminAuth();
      if (u === auth.username && p === auth.password) {
        sessionStorage.setItem(CMS_SESSION_KEY, '1');
        document.getElementById('loginError').hidden = true;
        showApp();
      } else {
        document.getElementById('loginError').hidden = false;
      }
    });

    document.querySelectorAll('.snav').forEach((btn) => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('saveAllBtn')?.addEventListener('click', commitSave);

    document.getElementById('logoutBtn')?.addEventListener('click', () => {
      sessionStorage.removeItem(CMS_SESSION_KEY);
      location.reload();
    });

    document.getElementById('mobileSidebarBtn')?.addEventListener('click', () => {
      document.getElementById('adminSidebar')?.classList.add('open');
    });
    document.getElementById('sidebarCloseBtn')?.addEventListener('click', () => {
      document.getElementById('adminSidebar')?.classList.remove('open');
    });
  });
})();
