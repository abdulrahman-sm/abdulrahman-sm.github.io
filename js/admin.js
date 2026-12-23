/* =========================================================
   Abdulrahman Samir Mahyoub — Hidden Admin CMS Logic
   ========================================================= */

(function () {
  const store = window.PortfolioStore;
  let data = store.loadData();

  const TAB_TITLES = {
    overview: 'نظرة عامة',
    profile: 'الملف الشخصي والنبذة',
    projects: 'إدارة المشاريع والشعارات',
    certs: 'الشهادات والدورات',
    skills: 'المهارات والتقنيات',
    timeline: 'الخبرات والتعليم',
    contact: 'التواصل والروابط وملف CV',
    settings: 'الأمان والنسخ الاحتياطي'
  };

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function toast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove('show'), 2600);
  }

  function persist(msg) {
    try {
      store.saveData(data);
      document.getElementById('lastUpdated').textContent = 'آخر تحديث: ' + data.meta.updatedAt;
      renderOverview();
      if (msg) toast(msg);
    } catch (e) {
      toast('تنبيه: مساحة المتصفح ممتلئة — استخدم صوراً أصغر أو رابطاً خارجياً');
    }
  }

  function readFileAsDataUrl(file, maxBytes) {
    return new Promise((resolve, reject) => {
      if (!file) return resolve('');
      if (maxBytes && file.size > maxBytes) {
        return reject(new Error('حجم الملف كبير جداً'));
      }
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function openEditor(title, html) {
    document.getElementById('editorTitle').textContent = title;
    document.getElementById('editorBody').innerHTML = html;
    document.getElementById('editorModal').classList.add('open');
  }
  function closeEditor() {
    document.getElementById('editorModal').classList.remove('open');
  }

  /* ---------- Auth Gate ---------- */
  function showApp() {
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('adminApp').classList.remove('hidden');
    renderAllAdmin();
  }

  function initAuth() {
    if (store.isAuthenticated()) {
      showApp();
    }
    document.getElementById('loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const pw = document.getElementById('loginPassword').value;
      if (store.login(pw)) {
        document.getElementById('loginError').textContent = '';
        showApp();
      } else {
        document.getElementById('loginError').textContent = 'كلمة المرور غير صحيحة';
      }
    });
    document.getElementById('logoutBtn').addEventListener('click', () => {
      store.logout();
      location.reload();
    });
  }

  /* ---------- Renderers ---------- */
  function renderAllAdmin() {
    document.getElementById('lastUpdated').textContent = 'آخر تحديث: ' + (data.meta.updatedAt || 'الآن');
    renderOverview();
    fillProfileForm();
    renderProjectsAdmin();
    renderCertsAdmin();
    renderSkillsAdmin();
    renderTimelineAdmin();
    fillContactForm();
  }

  function renderOverview() {
    const kb = store.getStorageUsageKB();
    document.getElementById('kpiGrid').innerHTML = `
      <div class="kpi-card"><div class="kpi-num">${data.projects.length}</div><div class="kpi-label">المشاريع المعروضة</div></div>
      <div class="kpi-card"><div class="kpi-num">${data.certificates.length}</div><div class="kpi-label">الشهادات والدورات</div></div>
      <div class="kpi-card"><div class="kpi-num">${data.skills.length}</div><div class="kpi-label">المهارات المسجلة</div></div>
      <div class="kpi-card"><div class="kpi-num">${kb} KB</div><div class="kpi-label">المساحة المستخدمة</div></div>
    `;
  }

  function fillProfileForm() {
    const p = data.profile;
    [
      'nameAr', 'nameEn', 'brandAr', 'brandEn', 'initials', 'experienceYears',
      'titleAr', 'titleEn', 'locationAr', 'locationEn', 'availabilityAr',
      'availabilityEn', 'heroSummaryAr', 'heroSummaryEn', 'aboutAr', 'aboutEn'
    ].forEach((k) => {
      const el = document.getElementById('pf_' + k);
      if (el) el.value = p[k] || '';
    });
    document.getElementById('pf_photoPreview').src = p.photo || 'assets/images/profile.jpg';
  }

  function renderProjectsAdmin() {
    const wrap = document.getElementById('adminProjectsList');
    wrap.innerHTML = data.projects.map((p) => `
      <div class="item-card">
        <div class="item-head">
          <div class="item-logo ${p.logoPlate ? 'plate' : ''}">
            <img src="${esc(p.logo || p.cover || '')}" alt="" />
          </div>
          <div>
            <h4>${esc(p.nameAr)}</h4>
            <small>${esc(p.category)} · ${esc(p.year || '2026')}</small>
          </div>
        </div>
        <p class="muted" style="font-size:0.85rem;">${esc((p.shortAr || '').slice(0, 100))}...</p>
        <div class="item-actions">
          <button class="btn btn-glass btn-sm" data-edit-proj="${esc(p.id)}">تعديل</button>
          <button class="btn btn-danger btn-sm" data-del-proj="${esc(p.id)}">حذف</button>
        </div>
      </div>
    `).join('');

    wrap.querySelectorAll('[data-edit-proj]').forEach((b) => b.addEventListener('click', () => {
      const proj = data.projects.find((x) => x.id === b.dataset.editProj);
      if (proj) openProjectEditor(proj);
    }));
    wrap.querySelectorAll('[data-del-proj]').forEach((b) => b.addEventListener('click', () => {
      if (!confirm('حذف هذا المشروع؟')) return;
      data.projects = data.projects.filter((x) => x.id !== b.dataset.delProj);
      persist('تم حذف المشروع');
      renderProjectsAdmin();
    }));
  }

  function openProjectEditor(proj) {
    const isNew = !proj;
    const p = proj || {
      id: store.uid('proj'),
      nameAr: '', nameEn: '', category: 'web', year: '2026',
      logo: '', logoPlate: true, cover: '', url: '',
      urlLabelAr: 'افتح الموقع', urlLabelEn: 'Open Website',
      shortAr: '', shortEn: '', featuresAr: [], featuresEn: [], tech: [], accent: '#00e5ff'
    };

    openEditor(isNew ? 'إضافة مشروع جديد' : 'تعديل المشروع', `
      <form id="projEditorForm">
        <div class="form-grid">
          <div class="field"><label>اسم المشروع (عربي)</label><input id="ep_nameAr" value="${esc(p.nameAr)}" required /></div>
          <div class="field"><label>Project Name (EN)</label><input id="ep_nameEn" value="${esc(p.nameEn)}" dir="ltr" /></div>
          <div class="field">
            <label>التصنيف</label>
            <select id="ep_cat">
              <option value="web" ${p.category === 'web' ? 'selected' : ''}>موقع ويب</option>
              <option value="app" ${p.category === 'app' ? 'selected' : ''}>تطبيق جوال</option>
              <option value="ecommerce" ${p.category === 'ecommerce' ? 'selected' : ''}>متجر إلكتروني</option>
            </select>
          </div>
          <div class="field"><label>السنة</label><input id="ep_year" value="${esc(p.year || '2026')}" dir="ltr" /></div>
          <div class="field full"><label>رابط الموقع / المشروع (اتركه فارغاً للتطبيقات)</label><input id="ep_url" value="${esc(p.url)}" dir="ltr" placeholder="https://..." /></div>
          <div class="field"><label>لون التمييز</label><input id="ep_accent" type="color" value="${esc(p.accent || '#00e5ff')}" /></div>
          <div class="field" style="justify-content:center;">
            <label class="check-row"><input type="checkbox" id="ep_plate" ${p.logoPlate ? 'checked' : ''} /> وضع خلفية بيضاء خلف الشعار</label>
          </div>
          <div class="field full"><label>وصف مختصر (عربي)</label><textarea id="ep_shortAr" rows="2">${esc(p.shortAr)}</textarea></div>
          <div class="field full"><label>Short Description (EN)</label><textarea id="ep_shortEn" rows="2" dir="ltr">${esc(p.shortEn)}</textarea></div>
          <div class="field full"><label>التقنيات (مفصولة بفاصلة ,)</label><input id="ep_tech" value="${esc((p.tech || []).join(', '))}" dir="ltr" placeholder="HTML5, CSS3, Flutter, Firebase" /></div>
          <div class="field full"><label>المميزات (كل ميزة في سطر - عربي)</label><textarea id="ep_featAr" rows="3">${esc((p.featuresAr || []).join('\n'))}</textarea></div>
          <div class="field"><label>رفع شعار جديد (اختياري)</label><input type="file" id="ep_logoFile" accept="image/*" /></div>
          <div class="field"><label>رفع صورة غلاف جديدة (اختياري)</label><input type="file" id="ep_coverFile" accept="image/*" /></div>
        </div>
        <div class="form-footer"><button type="submit" class="btn btn-primary">💾 حفظ المشروع</button></div>
      </form>
    `);

    document.getElementById('projEditorForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const logoFile = document.getElementById('ep_logoFile').files[0];
        const coverFile = document.getElementById('ep_coverFile').files[0];
        const newLogo = logoFile ? await readFileAsDataUrl(logoFile, 1200000) : p.logo;
        const newCover = coverFile ? await readFileAsDataUrl(coverFile, 1800000) : p.cover;

        const updated = {
          ...p,
          nameAr: document.getElementById('ep_nameAr').value.trim(),
          nameEn: document.getElementById('ep_nameEn').value.trim(),
          category: document.getElementById('ep_cat').value,
          year: document.getElementById('ep_year').value.trim(),
          url: document.getElementById('ep_url').value.trim(),
          accent: document.getElementById('ep_accent').value,
          logoPlate: document.getElementById('ep_plate').checked,
          shortAr: document.getElementById('ep_shortAr').value.trim(),
          shortEn: document.getElementById('ep_shortEn').value.trim(),
          tech: document.getElementById('ep_tech').value.split(',').map((s) => s.trim()).filter(Boolean),
          featuresAr: document.getElementById('ep_featAr').value.split('\n').map((s) => s.trim()).filter(Boolean),
          logo: newLogo,
          cover: newCover
        };

        if (isNew) data.projects.unshift(updated);
        else data.projects = data.projects.map((x) => x.id === p.id ? updated : x);

        persist('تم حفظ المشروع بنجاح!');
        renderProjectsAdmin();
        closeEditor();
      } catch (err) {
        toast('الصورة كبيرة جداً — جرّب صورة أقل من 1.2MB');
      }
    });
  }

  function renderCertsAdmin() {
    const wrap = document.getElementById('adminCertsList');
    if (!data.certificates.length) {
      wrap.innerHTML = '<div class="panel-card"><p class="muted">لا توجد شهادات بعد. اضغط "+ شهادة جديدة" لإضافة أول شهادة.</p></div>';
      return;
    }
    wrap.innerHTML = data.certificates.map((c) => `
      <div class="item-card">
        <div class="item-head">
          <div class="item-logo">${c.image ? `<img src="${esc(c.image)}" alt="" />` : '🎓'}</div>
          <div>
            <h4>${esc(c.titleAr)}</h4>
            <small>${esc(c.issuerAr)} · ${esc(c.date || '')}</small>
          </div>
        </div>
        <div class="item-actions">
          <button class="btn btn-glass btn-sm" data-edit-cert="${esc(c.id)}">تعديل</button>
          <button class="btn btn-danger btn-sm" data-del-cert="${esc(c.id)}">حذف</button>
        </div>
      </div>
    `).join('');

    wrap.querySelectorAll('[data-edit-cert]').forEach((b) => b.addEventListener('click', () => {
      const c = data.certificates.find((x) => x.id === b.dataset.editCert);
      if (c) openCertEditor(c);
    }));
    wrap.querySelectorAll('[data-del-cert]').forEach((b) => b.addEventListener('click', () => {
      if (!confirm('حذف هذه الشهادة؟')) return;
      data.certificates = data.certificates.filter((x) => x.id !== b.dataset.delCert);
      persist('تم حذف الشهادة');
      renderCertsAdmin();
    }));
  }

  function openCertEditor(cert) {
    const isNew = !cert;
    const c = cert || { id: store.uid('cert'), titleAr: '', titleEn: '', issuerAr: '', issuerEn: '', date: '2026', link: '', image: '' };
    openEditor(isNew ? 'إضافة شهادة جديدة' : 'تعديل الشهادة', `
      <form id="certEditorForm">
        <div class="form-grid">
          <div class="field"><label>اسم الشهادة / الدورة (عربي)</label><input id="ec_titleAr" value="${esc(c.titleAr)}" required /></div>
          <div class="field"><label>Certificate Title (EN)</label><input id="ec_titleEn" value="${esc(c.titleEn)}" dir="ltr" /></div>
          <div class="field"><label>الجهة المانحة (عربي)</label><input id="ec_issuerAr" value="${esc(c.issuerAr)}" /></div>
          <div class="field"><label>Issuer (EN)</label><input id="ec_issuerEn" value="${esc(c.issuerEn)}" dir="ltr" /></div>
          <div class="field"><label>التاريخ / السنة</label><input id="ec_date" value="${esc(c.date)}" dir="ltr" /></div>
          <div class="field"><label>رابط التحقق (اختياري)</label><input id="ec_link" value="${esc(c.link)}" dir="ltr" placeholder="https://..." /></div>
          <div class="field full"><label>صورة الشهادة (اختياري)</label><input type="file" id="ec_imgFile" accept="image/*" /></div>
        </div>
        <div class="form-footer"><button type="submit" class="btn btn-primary">💾 حفظ الشهادة</button></div>
      </form>
    `);

    document.getElementById('certEditorForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        const f = document.getElementById('ec_imgFile').files[0];
        const img = f ? await readFileAsDataUrl(f, 1800000) : c.image;
        const updated = {
          ...c,
          titleAr: document.getElementById('ec_titleAr').value.trim(),
          titleEn: document.getElementById('ec_titleEn').value.trim(),
          issuerAr: document.getElementById('ec_issuerAr').value.trim(),
          issuerEn: document.getElementById('ec_issuerEn').value.trim(),
          date: document.getElementById('ec_date').value.trim(),
          link: document.getElementById('ec_link').value.trim(),
          image: img
        };
        if (isNew) data.certificates.unshift(updated);
        else data.certificates = data.certificates.map((x) => x.id === c.id ? updated : x);
        persist('تم حفظ الشهادة!');
        renderCertsAdmin();
        closeEditor();
      } catch (err) {
        toast('صورة الشهادة كبيرة جداً');
      }
    });
  }

  function renderSkillsAdmin() {
    const wrap = document.getElementById('adminSkillsList');
    wrap.innerHTML = data.skills.map((s) => `
      <div class="row-card">
        <div>
          <strong>${esc(s.nameAr)}</strong>
          <small>${esc(s.nameEn)} · ${esc(s.category)} · ${Number(s.level)}%</small>
        </div>
        <div class="row-actions">
          <button class="btn btn-glass btn-sm" data-edit-skill="${esc(s.id)}">تعديل</button>
          <button class="btn btn-danger btn-sm" data-del-skill="${esc(s.id)}">حذف</button>
        </div>
      </div>
    `).join('');

    wrap.querySelectorAll('[data-edit-skill]').forEach((b) => b.addEventListener('click', () => {
      const s = data.skills.find((x) => x.id === b.dataset.editSkill);
      if (s) openSkillEditor(s);
    }));
    wrap.querySelectorAll('[data-del-skill]').forEach((b) => b.addEventListener('click', () => {
      data.skills = data.skills.filter((x) => x.id !== b.dataset.delSkill);
      persist('تم حذف المهارة');
      renderSkillsAdmin();
    }));
  }

  function openSkillEditor(skill) {
    const isNew = !skill;
    const s = skill || { id: store.uid('skill'), nameAr: '', nameEn: '', category: 'web', level: 85 };
    openEditor(isNew ? 'إضافة مهارة جديدة' : 'تعديل المهارة', `
      <form id="skillEditorForm">
        <div class="form-grid">
          <div class="field"><label>اسم المهارة (عربي)</label><input id="es_nameAr" value="${esc(s.nameAr)}" required /></div>
          <div class="field"><label>Skill Name (EN)</label><input id="es_nameEn" value="${esc(s.nameEn)}" dir="ltr" /></div>
          <div class="field">
            <label>التصنيف</label>
            <select id="es_cat">
              <option value="web" ${s.category === 'web' ? 'selected' : ''}>ويب</option>
              <option value="mobile" ${s.category === 'mobile' ? 'selected' : ''}>تطبيقات جوال</option>
              <option value="backend" ${s.category === 'backend' ? 'selected' : ''}>بيانات وخوادم</option>
              <option value="design" ${s.category === 'design' ? 'selected' : ''}>تصميم UI/UX</option>
              <option value="tools" ${s.category === 'tools' ? 'selected' : ''}>أدوات</option>
            </select>
          </div>
          <div class="field"><label>مستوى الإتقان (%)</label><input id="es_level" type="number" min="10" max="100" value="${Number(s.level)}" required /></div>
        </div>
        <div class="form-footer"><button type="submit" class="btn btn-primary">💾 حفظ المهارة</button></div>
      </form>
    `);
    document.getElementById('skillEditorForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const updated = {
        ...s,
        nameAr: document.getElementById('es_nameAr').value.trim(),
        nameEn: document.getElementById('es_nameEn').value.trim(),
        category: document.getElementById('es_cat').value,
        level: Number(document.getElementById('es_level').value)
      };
      if (isNew) data.skills.push(updated);
      else data.skills = data.skills.map((x) => x.id === s.id ? updated : x);
      persist('تم حفظ المهارة!');
      renderSkillsAdmin();
      closeEditor();
    });
  }

  function renderTimelineAdmin() {
    const wrap = document.getElementById('adminTimelineList');
    wrap.innerHTML = data.timeline.map((t) => `
      <div class="row-card">
        <div>
          <strong>${esc(t.titleAr)}</strong>
          <small>${esc(t.periodAr)} · ${esc(t.orgAr)}</small>
        </div>
        <div class="row-actions">
          <button class="btn btn-glass btn-sm" data-edit-tl="${esc(t.id)}">تعديل</button>
          <button class="btn btn-danger btn-sm" data-del-tl="${esc(t.id)}">حذف</button>
        </div>
      </div>
    `).join('');

    wrap.querySelectorAll('[data-edit-tl]').forEach((b) => b.addEventListener('click', () => {
      const t = data.timeline.find((x) => x.id === b.dataset.editTl);
      if (t) openTimelineEditor(t);
    }));
    wrap.querySelectorAll('[data-del-tl]').forEach((b) => b.addEventListener('click', () => {
      data.timeline = data.timeline.filter((x) => x.id !== b.dataset.delTl);
      persist('تم حذف العنصر');
      renderTimelineAdmin();
    }));
  }

  function openTimelineEditor(item) {
    const isNew = !item;
    const t = item || { id: store.uid('tl'), type: 'experience', periodAr: '', periodEn: '', titleAr: '', titleEn: '', orgAr: '', orgEn: '', descAr: '', descEn: '' };
    openEditor(isNew ? 'إضافة خبرة أو مؤهل' : 'تعديل العنصر', `
      <form id="tlEditorForm">
        <div class="form-grid">
          <div class="field">
            <label>النوع</label>
            <select id="et_type">
              <option value="experience" ${t.type === 'experience' ? 'selected' : ''}>خبرة عملية</option>
              <option value="education" ${t.type === 'education' ? 'selected' : ''}>مؤهل أكاديمي</option>
            </select>
          </div>
          <div class="field"><label>الفترة (عربي)</label><input id="et_periodAr" value="${esc(t.periodAr)}" /></div>
          <div class="field"><label>Period (EN)</label><input id="et_periodEn" value="${esc(t.periodEn)}" dir="ltr" /></div>
          <div class="field"><label>العنوان (عربي)</label><input id="et_titleAr" value="${esc(t.titleAr)}" required /></div>
          <div class="field"><label>Title (EN)</label><input id="et_titleEn" value="${esc(t.titleEn)}" dir="ltr" /></div>
          <div class="field"><label>الجهة / الجامعة (عربي)</label><input id="et_orgAr" value="${esc(t.orgAr)}" /></div>
          <div class="field"><label>Organization (EN)</label><input id="et_orgEn" value="${esc(t.orgEn)}" dir="ltr" /></div>
          <div class="field full"><label>الوصف (عربي)</label><textarea id="et_descAr" rows="2">${esc(t.descAr)}</textarea></div>
          <div class="field full"><label>Description (EN)</label><textarea id="et_descEn" rows="2" dir="ltr">${esc(t.descEn)}</textarea></div>
        </div>
        <div class="form-footer"><button type="submit" class="btn btn-primary">💾 حفظ</button></div>
      </form>
    `);

    document.getElementById('tlEditorForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const updated = {
        ...t,
        type: document.getElementById('et_type').value,
        periodAr: document.getElementById('et_periodAr').value.trim(),
        periodEn: document.getElementById('et_periodEn').value.trim(),
        titleAr: document.getElementById('et_titleAr').value.trim(),
        titleEn: document.getElementById('et_titleEn').value.trim(),
        orgAr: document.getElementById('et_orgAr').value.trim(),
        orgEn: document.getElementById('et_orgEn').value.trim(),
        descAr: document.getElementById('et_descAr').value.trim(),
        descEn: document.getElementById('et_descEn').value.trim()
      };
      if (isNew) data.timeline.unshift(updated);
      else data.timeline = data.timeline.map((x) => x.id === t.id ? updated : x);
      persist('تم الحفظ!');
      renderTimelineAdmin();
      closeEditor();
    });
  }

  function fillContactForm() {
    const c = data.contact;
    const s = data.social || {};
    const cv = data.cv || {};
    document.getElementById('ct_phone').value = c.phone || '';
    document.getElementById('ct_whatsapp').value = c.whatsapp || '';
    document.getElementById('ct_email').value = c.email || '';
    document.getElementById('ct_locationAr').value = c.locationAr || '';
    document.getElementById('ct_locationEn').value = c.locationEn || '';
    ['github', 'linkedin', 'instagram', 'twitter', 'behance', 'website'].forEach((k) => {
      document.getElementById('sc_' + k).value = s[k] || '';
    });
    document.getElementById('cv_externalUrl').value = cv.externalUrl || '';
    document.getElementById('cv_fileStatus').textContent = cv.fileName
      ? 'الملف المرفوع حالياً: ' + cv.fileName
      : 'لا يوجد ملف PDF مرفوع حالياً — يعمل زر التحميل بعرض CV تفاعلي قابل للطباعة والحفظ كـ PDF.';
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'abdulrahman-portfolio-data.json';
    a.click();
    toast('تم تصدير النسخة الاحتياطية!');
  }

  /* ---------- Events ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initAuth();

    // Navigation tabs
    document.getElementById('sbNav').addEventListener('click', (e) => {
      const btn = e.target.closest('.sb-btn');
      if (!btn) return;
      const tab = btn.dataset.tab;
      document.querySelectorAll('.sb-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      document.getElementById('tab-' + tab).classList.add('active');
      document.getElementById('tabTitle').textContent = TAB_TITLES[tab] || tab;
    });

    // Profile save
    document.getElementById('profileForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      [
        'nameAr', 'nameEn', 'brandAr', 'brandEn', 'initials', 'experienceYears',
        'titleAr', 'titleEn', 'locationAr', 'locationEn', 'availabilityAr',
        'availabilityEn', 'heroSummaryAr', 'heroSummaryEn', 'aboutAr', 'aboutEn'
      ].forEach((k) => {
        const el = document.getElementById('pf_' + k);
        if (el) data.profile[k] = el.value.trim();
      });
      const photoFile = document.getElementById('pf_photoFile').files[0];
      if (photoFile) {
        try {
          data.profile.photo = await readFileAsDataUrl(photoFile, 2000000);
          document.getElementById('pf_photoPreview').src = data.profile.photo;
        } catch (err) {
          toast('حجم الصورة كبير جداً (الحد 2MB)');
          return;
        }
      }
      persist('تم حفظ الملف الشخصي بنجاح!');
    });

    // Contact, Social & CV save
    document.getElementById('contactSettingsForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      data.contact.phone = document.getElementById('ct_phone').value.trim();
      data.contact.whatsapp = document.getElementById('ct_whatsapp').value.trim();
      data.contact.email = document.getElementById('ct_email').value.trim();
      data.contact.locationAr = document.getElementById('ct_locationAr').value.trim();
      data.contact.locationEn = document.getElementById('ct_locationEn').value.trim();
      data.social = data.social || {};
      ['github', 'linkedin', 'instagram', 'twitter', 'behance', 'website'].forEach((k) => {
        data.social[k] = document.getElementById('sc_' + k).value.trim();
      });
      data.cv = data.cv || {};
      data.cv.externalUrl = document.getElementById('cv_externalUrl').value.trim();
      const cvFile = document.getElementById('cv_fileInput').files[0];
      if (cvFile) {
        try {
          data.cv.fileData = await readFileAsDataUrl(cvFile, 3000000);
          data.cv.fileName = cvFile.name;
        } catch (err) {
          toast('حجم ملف PDF أكبر من 3MB — ارفعه على Google Drive وضع الرابط');
          return;
        }
      }
      persist('تم حفظ بيانات التواصل والروابط و CV!');
      fillContactForm();
    });

    document.getElementById('cv_clearBtn').addEventListener('click', () => {
      data.cv.fileData = '';
      data.cv.fileName = '';
      persist('تم حذف الملف المرفوع');
      fillContactForm();
    });

    // New item buttons
    document.getElementById('newProjectBtn').addEventListener('click', () => openProjectEditor(null));
    document.getElementById('newCertBtn').addEventListener('click', () => openCertEditor(null));
    document.getElementById('newSkillBtn').addEventListener('click', () => openSkillEditor(null));
    document.getElementById('newTimelineBtn').addEventListener('click', () => openTimelineEditor(null));

    // Close modal
    document.getElementById('editorClose').addEventListener('click', closeEditor);
    document.getElementById('editorModal').addEventListener('click', (e) => {
      if (e.target.id === 'editorModal') closeEditor();
    });

    // Password change
    document.getElementById('passwordForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const np = document.getElementById('newPassword').value.trim();
      if (np.length < 4) return;
      data.meta.adminPassword = np;
      document.getElementById('newPassword').value = '';
      persist('تم تحديث كلمة مرور الإدارة!');
    });

    // Backup / Import / Reset
    document.getElementById('exportBtn').addEventListener('click', exportJson);
    document.getElementById('exportQuickBtn').addEventListener('click', exportJson);
    document.getElementById('importInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          data = parsed;
          persist('تم استيراد النسخة الاحتياطية بنجاح!');
          renderAllAdmin();
        } catch (err) {
          toast('ملف JSON غير صالح');
        }
      };
      reader.readAsText(file);
    });
    document.getElementById('resetBtn').addEventListener('click', () => {
      if (!confirm('هل تريد استعادة البيانات الافتراضية؟ ستُحذف تعديلاتك المحلية.')) return;
      data = store.resetData();
      renderAllAdmin();
      toast('تمت استعادة البيانات الافتراضية');
    });
  });
})();
