// ════════════════════════════════════════════════════════════
// NaNa Corner (@nana_cornerr) — Luxury Chocolate & Gold Motion
// 100% REAL Instagram Photos (24 photos + 4 embedded reels)
// GSAP 3 + ScrollTrigger Parallax + Swiper 3D Coverflow
// ════════════════════════════════════════════════════════════

const IG_URL = 'https://www.instagram.com/nana_cornerr';
const WA_URL = 'https://wa.me/message/VHD3VBN7WY6BK1';
const PRODUCTS_KEY = 'nana_corner_products_v4';
const CART_KEY = 'nana_corner_cart_v4';
const REELS_KEY = 'nana_corner_reels_v4';

// ── 24 REAL Instagram Photos (ZERO fake/generated images!) ──
const GALLERY = [
  // Trays, Towers & Domes (9)
  { src: 'images/ig/ig_brownie_2.jpg',        cat: 'trays',  title: 'ستاند شوكولاتة الزهور — آل الشرهان', sub: 'ضيافة أم العرسان' },
  { src: 'images/ig/tray_fatima_hussein.jpg', cat: 'trays',  title: 'برج شوكولاتة — فاطمة & حسين',        sub: '4 طبقات بلجيكية' },
  { src: 'images/ig/ig_brownie_1.jpg',        cat: 'trays',  title: 'قبة شوكولاتة — إبراهيم & ريما',      sub: 'وردة سماوية فاخرة' },
  { src: 'images/ig/ig_brownie_3.jpg',        cat: 'trays',  title: 'قبة شوكولاتة — عبدالله & منيه',      sub: 'تصميم خاص بالاسم' },
  { src: 'images/ig/tray_alobaidi.jpg',       cat: 'trays',  title: 'صينية أفراح آل العبيدي',             sub: 'أكريليك ذهبي' },
  { src: 'images/ig/tray_red_drape.jpg',      cat: 'trays',  title: 'طقم صينيتين بالثيم الأحمر',          sub: 'شوكولاتة بلجيكية' },
  { src: 'images/ig/tray_nana_monogram.jpg',  cat: 'trays',  title: 'برج NaNa بشعار الدار',               sub: 'تقديم رسمي فاخر' },
  { src: 'images/ig/tray_brownie_tiered.jpg', cat: 'trays',  title: 'صينية براوني وشوكولاتة 3 طبقات',     sub: 'تشكيلة مختارة' },
  { src: 'images/ig/tray_duo_alhashim.jpg',   cat: 'trays',  title: 'تشكيلة أفراح آل حاتم',               sub: 'ديكور مخملي' },
  // Buffets & Themes (9)
  { src: 'images/ig/buffet_red.jpg',          cat: 'buffet', title: 'البوفيه القرمزي الملكي',             sub: 'قواعد ذهبية وورد' },
  { src: 'images/ig/buffet_lilac.jpg',        cat: 'buffet', title: 'بوفيه السويت الليلاك الحالم',        sub: 'ريلز إنستجرام' },
  { src: 'images/ig/ig_pearl_2.jpg',          cat: 'buffet', title: 'بوفيه ثيم اللؤلؤ الكامل',            sub: 'كحلي ولؤلؤ بحري' },
  { src: 'images/ig/reel_wedding_4.jpg',      cat: 'buffet', title: 'برج اللؤلؤ — نشوان & روان',          sub: 'ريلز إنستجرام' },
  { src: 'images/ig/ig_pearl_1.jpg',          cat: 'buffet', title: 'تفاصيل برج الأصداف وحوض السمك',      sub: 'تصميم حصري' },
  { src: 'images/ig/ig_pearl_3.jpg',          cat: 'buffet', title: 'عمود اللؤلؤ الكامل',                 sub: 'أفراح صنعاء' },
  { src: 'images/ig/ig_pearl_4.jpg',          cat: 'buffet', title: 'صينية اللؤلؤ — نشوان & روان',        sub: 'أكريليك خاص' },
  { src: 'images/ig/ig_pearl_5.jpg',          cat: 'buffet', title: 'صينية الأصداف واللؤلؤ الملكية',      sub: 'شوكولاتة بلجيكية' },
  { src: 'images/ig/hall_purple.jpg',         cat: 'buffet', title: 'إطلالة القاعة والمناسبات',           sub: 'تغطية خاصة' },
  // Drinks Bar (4)
  { src: 'images/ig/drinks_bar_setup.jpg',    cat: 'drinks', title: 'بار المشروبات العصري',               sub: 'موزعات ونكهات طبيعية' },
  { src: 'images/ig/drinks_red_mocktail.jpg', cat: 'drinks', title: 'موكتيل التوت الأحمر الكريستالي',     sub: 'طاقم تقديم رسمي' },
  { src: 'images/ig/drinks_blue_mocktail.jpg',cat: 'drinks', title: 'موكتيل البلو لاجون المنعش',          sub: 'ضيافة فاخرة' },
  { src: 'images/ig/ig_pack_3.jpg',           cat: 'drinks', title: 'مشروبات الليمون الفوارة بالشموع',    sub: 'ركن ضيافة راقٍ' },
  // Pistachio Cups & White Satin Buffet (2)
  { src: 'images/ig/ig_pack_1.jpg',           cat: 'cups',   title: 'أكواب حلى البستاشيو والكريمة',       sub: 'توزيعات فاخرة' },
  { src: 'images/ig/ig_pack_2.jpg',           cat: 'cups',   title: 'طاولة البوفيه الأبيض والساتان',      sub: 'شموع وحلى فستق' }
];

const HERO_SLIDES = [
  { title: 'ستاند شوكولاتة الزهور — آل الشرهان', img: 'images/ig/ig_brownie_2.jpg' },
  { title: 'برج شوكولاتة — فاطمة & حسين',        img: 'images/ig/tray_fatima_hussein.jpg' },
  { title: 'بوفيه السويت الليلاك الحالم',        img: 'images/ig/buffet_lilac.jpg' },
  { title: 'ثيم اللؤلؤ — نشوان & روان',          img: 'images/ig/reel_wedding_4.jpg' },
  { title: 'البوفيه القرمزي الملكي',             img: 'images/ig/buffet_red.jpg' },
  { title: 'طاولة البوفيه الأبيض بالشموع',       img: 'images/ig/ig_pack_2.jpg' }
];

const STORIES = [
  { src: 'images/ig/logo.jpg',                label: 'اللوقو الرسمي',  caption: 'هوية NaNa Corner الفاخرة — صنعاء، اليمن ✨' },
  { src: 'images/ig/ig_brownie_2.jpg',        label: 'شوكولاتة الزهور', caption: 'ستاند الشوكولاتة البلجيكية — ضيافة أم العرسان 🍫' },
  { src: 'images/ig/ig_brownie_1.jpg',        label: 'قبب الأسماء',    caption: 'قبة إبراهيم & ريما بشريطة مخصصة ووردة سماوية 💙' },
  { src: 'images/ig/reel_wedding_4.jpg',      label: 'ثيم اللؤلؤ',     caption: 'برج الأصداف واللؤلؤ الكحلي — نشوان & روان 🦪' },
  { src: 'images/ig/buffet_lilac.jpg',        label: 'بوفيه الليلك',   caption: 'تنسيق ليلاك حالم على ستاندات بيضاء متدرجة 💜' },
  { src: 'images/ig/buffet_red.jpg',          label: 'الثيم الأحمر',   caption: 'بوفيه أحمر قاني مع قواعد ذهبية ملكية ❤️' },
  { src: 'images/ig/drinks_red_mocktail.jpg', label: 'بار المشروبات',  caption: 'موكتيلات منعشة وتقديم بالزي الرسمي الأسود 🍹' },
  { src: 'images/ig/ig_pack_1.jpg',           label: 'أكواب البستاشيو',caption: 'أكواب حلى الفستق والكريمة للاستقبال والتوزيعات 🌿' }
];

// ── Interactive Event Theme Switcher Data ──
const THEMES = [
  {
    id: 'choco', label: '🍫 الشوكولاتة الكلاسيكية', badge: 'ضيافة أم العرسان & آل الشرهان',
    title: 'ثيم الشوكولاتة البلجيكية الفاخرة',
    desc: 'أفخر تشكيلات الشوكولاتة البنية والبيضاء بتصاميم الزهور والأبراج والقبب المحفورة بأسماء العرسان — لمسة فخامة كلاسيكية تليق بأكبر الأفراح.',
    points: ['ستاندات متعددة الارتفاعات بلمسة ورد أبيض طبيعي', 'قبب شوكولاتة بشرائط الأسماء والتاريخ', 'تقديم راقٍ من طاقم NaNa بشارات ذهبية'],
    images: ['images/ig/ig_brownie_2.jpg', 'images/ig/ig_brownie_1.jpg', 'images/ig/ig_brownie_3.jpg', 'images/ig/tray_fatima_hussein.jpg'],
    productId: 1
  },
  {
    id: 'pearl', label: '🦪 ثيم اللؤلؤ الكحلي', badge: 'أفراح نشوان & روان',
    title: 'ثيم اللؤلؤ والأصداف البحري الملكي',
    desc: 'إبداع استثنائي يجمع الشوكولاتة البيضاء بقوالب الأصداف واللؤلؤ مع حوض زجاجي مضيء وقواعد كحلية مخملية تخطف الأنظار.',
    points: ['برج أصداف كامل من الشوكولاتة البيضاء الفاخرة', 'صواني دائرية بتفاصيل بحرية ولآلئ ناعمة', 'طقم بوفيه كامل باللون الكحلي والأبيض'],
    images: ['images/ig/ig_pearl_2.jpg', 'images/ig/reel_wedding_4.jpg', 'images/ig/ig_pearl_4.jpg', 'images/ig/ig_pearl_5.jpg'],
    productId: 3
  },
  {
    id: 'crimson', label: '❤️ الثيم القرمزي الملكي', badge: 'فاطمة & حسين • آل حاتم',
    title: 'ثيم القرمزي والذهب لسهرات ملوكية',
    desc: 'حضور قوي وجريء بالأحمر القاني المتناسق مع القواعد الذهبية والستائر المخملية لصناعة مشهد لا يُنسى في مدخل القاعة.',
    points: ['أهرامات ترافل حمراء على قواعد ذهبية لامعة', 'صواني أعراس 4 طبقات بشرائط NaNa الفاخرة', 'تنسيق متطابق مع الورود الحمراء الطبيعية'],
    images: ['images/ig/buffet_red.jpg', 'images/ig/tray_red_drape.jpg', 'images/ig/tray_fatima_hussein.jpg', 'images/ig/tray_duo_alhashim.jpg'],
    productId: 2
  },
  {
    id: 'lilac', label: '💜 ثيم الليلك الحالم', badge: 'بوفيه سويت • ريلز إنستجرام',
    title: 'ثيم الليلك واللافندر الهادئ',
    desc: 'تصميم رومانسي ناعم بدرجات الليلاك على ستاندات بيضاء متموجة، مثالي للخطوبة وحفلات الاستقبال الأنيقة.',
    points: ['تدرجات لونية متناغمة من الليلاك واللافندر', 'أكثر من 8 أشكال لأبراج الشوكولاتة والترافل', 'تنسيق ورد طبيعي متدفق حول الطاولة'],
    images: ['images/ig/buffet_lilac.jpg', 'images/ig/hall_purple.jpg', 'images/ig/tray_nana_monogram.jpg'],
    productId: 2
  },
  {
    id: 'white', label: '🕯️ الساتان الأبيض والشموع', badge: 'حلى البستاشيو والمشروبات',
    title: 'بوفيه الساتان الأبيض وأكواب البستاشيو',
    desc: 'أناقة ناصعة بالساتان الأبيض والشموع الطويلة مع أكواب حلى البستاشيو الفاخرة وركن مشروبات الليمون الفوارة.',
    points: ['طاولة ساتان أبيض مزمومة بلمسة كلاسيكية ناعمة', 'أكواب حلى فستق وكريمة مزيّنة بالورد الأبيض', 'ركن مشروبات فوارة بالليمون الطازج والشموع'],
    images: ['images/ig/ig_pack_2.jpg', 'images/ig/ig_pack_1.jpg', 'images/ig/ig_pack_3.jpg'],
    productId: 8
  }
];

const DEFAULT_PRODUCTS = [
  { id: 1, name: 'أبراج وقبب الشوكولاتة البلجيكية', category: 'trays',  priceLabel: 'حسب الحجم',     image: 'images/ig/ig_brownie_2.jpg' },
  { id: 2, name: 'بوفيه سويت ملكي (ليلك / قرمزي)',  category: 'buffet', priceLabel: 'حسب عدد الضيوف',image: 'images/ig/buffet_red.jpg' },
  { id: 3, name: 'ثيم اللؤلؤ والأصداف الكحلي',      category: 'buffet', priceLabel: 'حسب الطلب',     image: 'images/ig/ig_pearl_2.jpg' },
  { id: 6, name: 'بار مشروبات وموكتيلات حيّة',      category: 'drinks', priceLabel: 'حسب عدد الضيوف',image: 'images/ig/drinks_bar_setup.jpg' },
  { id: 8, name: 'أكواب حلى البستاشيو والساتان',    category: 'cups',   priceLabel: 'حسب العدد',     image: 'images/ig/ig_pack_1.jpg' }
];

const DEFAULT_REELS = [
  { id: 'r1', title: 'ثيم اللؤلؤ والأصداف',     desc: 'نشوان & روان — كحلي ولؤلؤ',   tag: 'Pearl Reel',    poster: 'images/ig/reel_wedding_4.jpg', embedUrl: 'https://www.instagram.com/reel/DgVpGTIPgZN/embed/', igUrl: 'https://www.instagram.com/nana_cornerr/reel/DgVpGTIPgZN/' },
  { id: 'r2', title: 'بوفيه السويت الليلاك',    desc: 'أجواء ليلكية حالمة مع الورد', tag: 'Lilac Reel',    poster: 'images/ig/buffet_lilac.jpg',       embedUrl: 'https://www.instagram.com/reel/DNTvYf_oz6e/embed/', igUrl: 'https://www.instagram.com/nana_cornerr/reel/DNTvYf_oz6e/' },
  { id: 'r3', title: 'البوفيه القرمزي الملكي',  desc: 'أحمر قاني وقواعد ذهبية',      tag: 'Crimson Reel',  poster: 'images/ig/buffet_red.jpg',         embedUrl: 'https://www.instagram.com/reel/DadubmjMiNz/embed/', igUrl: 'https://www.instagram.com/nana_cornerr/reel/DadubmjMiNz/' },
  { id: 'r4', title: 'إطلالة القاعة والمناسبات',desc: 'تغطية خاصة لأرقى الأفراح',    tag: 'Hall Showcase', poster: 'images/ig/hall_purple.jpg',        embedUrl: 'https://www.instagram.com/reel/DTI7CNtCLjG/embed/', igUrl: 'https://www.instagram.com/shatha_mohammed_photographer/reel/DTI7CNtCLjG/' }
];

let gallery = [...GALLERY];
let visibleGallery = [...GALLERY];
let products = [];
let reels = [];
let cart = [];
let heroIdx = 0;
let heroTimer = null;
let lbIdx = 0;
let storyIdx = 0;
let storyTimer = null;

document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  loadState();
  initDustAndCursor();
  initHeader();
  initHero();
  renderStories();
  renderFilmstrips();
  initThemeSwitcher();
  renderCoverflow();
  renderReels();
  initUploaders();
  renderGallery('all');
  initGalleryFilters();
  initCart();
  initStoriesModal();
  initLightbox();
  initVideoModal();
  initTilt();
  initGSAP();

  const yr = document.getElementById('yearNow');
  if (yr) yr.textContent = new Date().getFullYear();
});

function initLoader() {
  const el = document.getElementById('preloader');
  if (!el) return;
  const hide = () => el.classList.add('hide');
  window.addEventListener('load', () => setTimeout(hide, 480));
  setTimeout(hide, 1400);
}

function loadState() {
  try {
    const p = localStorage.getItem(PRODUCTS_KEY);
    products = p ? JSON.parse(p) : JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
  } catch { products = JSON.parse(JSON.stringify(DEFAULT_PRODUCTS)); }
  try {
    const r = localStorage.getItem(REELS_KEY);
    reels = r ? JSON.parse(r) : JSON.parse(JSON.stringify(DEFAULT_REELS));
  } catch { reels = JSON.parse(JSON.stringify(DEFAULT_REELS)); }
  try {
    cart = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  } catch { cart = []; }
  updateCartUI();
}

function initDustAndCursor() {
  const halo = document.getElementById('cursorHalo');
  const meter = document.getElementById('scrollMeter');
  if (halo) {
    window.addEventListener('pointermove', (e) => {
      halo.style.left = `${e.clientX}px`;
      halo.style.top = `${e.clientY}px`;
    }, { passive: true });
  }
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (meter && max > 0) meter.style.width = `${(window.scrollY / max) * 100}%`;
    document.getElementById('siteHeader')?.classList.toggle('scrolled', window.scrollY > 36);
  }, { passive: true });

  const layer = document.getElementById('dustLayer');
  if (layer) {
    for (let i = 0; i < 24; i++) {
      const s = document.createElement('span');
      s.className = 'gold-dust';
      const sz = Math.random() * 4 + 2;
      s.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*100}%;animation-duration:${Math.random()*10+9}s;animation-delay:${Math.random()*8}s;`;
      layer.appendChild(s);
    }
  }
}

function initHeader() {
  const burger = document.getElementById('hamburger');
  const menu = document.getElementById('navMenu');
  burger?.addEventListener('click', () => menu?.classList.toggle('open'));
  menu?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => menu.classList.remove('open')));
}

function initHero() {
  const bgs = document.querySelectorAll('.hbg');
  const dots = document.querySelectorAll('.hd');
  const img = document.getElementById('heroFocusImg');
  const title = document.getElementById('heroFocusTitle');

  const show = (i) => {
    heroIdx = (i + bgs.length) % bgs.length;
    bgs.forEach((b, n) => b.classList.toggle('active', n === heroIdx));
    dots.forEach((d, n) => d.classList.toggle('active', n === heroIdx));
    const s = HERO_SLIDES[heroIdx];
    if (s && img) {
      img.style.opacity = '0.2';
      setTimeout(() => { img.src = s.img; img.style.opacity = '1'; }, 220);
    }
    if (s && title) title.textContent = s.title;
  };

  dots.forEach((d) => d.addEventListener('click', () => {
    show(Number(d.dataset.i));
    clearInterval(heroTimer);
    heroTimer = setInterval(() => show(heroIdx + 1), 4800);
  }));
  heroTimer = setInterval(() => show(heroIdx + 1), 4800);

  document.querySelectorAll('.kpi strong[data-num]').forEach((el) => {
    const target = Number(el.dataset.num);
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 1500, 1);
      const e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(e * target).toLocaleString('en-US');
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

// ── Stories ──
function renderStories() {
  const row = document.getElementById('storiesRow');
  if (!row) return;
  row.innerHTML = STORIES.map((s, i) => `
    <button type="button" class="story-btn" onclick="openStory(${i})">
      <span class="s-ring"><img src="${s.src}" alt="${s.label}" loading="lazy" /></span>
      <em>${s.label}</em>
    </button>
  `).join('');
}

function initStoriesModal() {
  document.getElementById('storyClose')?.addEventListener('click', closeStory);
  document.getElementById('storyPrev')?.addEventListener('click', () => openStory(storyIdx - 1));
  document.getElementById('storyNext')?.addEventListener('click', () => openStory(storyIdx + 1));
  document.getElementById('storyModal')?.addEventListener('click', (e) => { if (e.target.id === 'storyModal') closeStory(); });
}

function openStory(i) {
  storyIdx = (i + STORIES.length) % STORIES.length;
  const s = STORIES[storyIdx];
  const modal = document.getElementById('storyModal');
  const bars = document.getElementById('storyBars');
  if (!modal || !bars) return;
  bars.innerHTML = STORIES.map((_, n) => `<span class="sm-bar ${n < storyIdx ? 'done' : ''}"><i id="sb-${n}"></i></span>`).join('');
  document.getElementById('storyImg').src = s.src;
  document.getElementById('storyLabel').textContent = s.label;
  document.getElementById('storyCaption').textContent = s.caption;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  clearTimeout(storyTimer);
  const bar = document.getElementById(`sb-${storyIdx}`);
  if (bar) {
    bar.style.transition = 'none'; bar.style.width = '0%';
    requestAnimationFrame(() => { bar.style.transition = 'width 4.5s linear'; bar.style.width = '100%'; });
  }
  storyTimer = setTimeout(() => { if (storyIdx < STORIES.length - 1) openStory(storyIdx + 1); else closeStory(); }, 4500);
}
window.openStory = openStory;
function closeStory() { clearTimeout(storyTimer); document.getElementById('storyModal')?.classList.remove('open'); document.body.style.overflow = ''; }

// ── Dual Cinema Filmstrips ──
function renderFilmstrips() {
  const top = document.getElementById('filmTop');
  const bot = document.getElementById('filmBot');
  if (!top || !bot) return;
  const h1 = gallery.slice(0, 12);
  const h2 = gallery.slice(12);
  const build = (arr, off) => {
    const html = arr.map((g, i) => `<div class="ftile" onclick="openLightbox(${off + i})"><img src="${g.src}" alt="${g.title}" loading="lazy" /></div>`).join('');
    return html + html;
  };
  top.innerHTML = build(h1, 0);
  bot.innerHTML = build(h2, 12);
}

// ── Interactive Event Theme Switcher ──
function initThemeSwitcher() {
  const tabs = document.getElementById('themeTabs');
  if (!tabs) return;
  tabs.innerHTML = THEMES.map((t, i) => `<button type="button" class="ts-tab ${i === 0 ? 'active' : ''}" onclick="selectTheme(${i})">${t.label}</button>`).join('');
  selectTheme(0);
}

function selectTheme(i) {
  const t = THEMES[i];
  if (!t) return;
  document.querySelectorAll('.ts-tab').forEach((b, n) => b.classList.toggle('active', n === i));
  const img = document.getElementById('tsMainImg');
  if (img) {
    img.style.opacity = '0.2';
    setTimeout(() => { img.src = t.images[0]; img.style.opacity = '1'; }, 180);
  }
  document.getElementById('tsBadge').textContent = t.badge;
  document.getElementById('tsTitle').textContent = t.title;
  document.getElementById('tsDesc').textContent = t.desc;
  document.getElementById('tsPoints').innerHTML = t.points.map((p) => `<li>${p}</li>`).join('');
  document.getElementById('tsAddBtn').onclick = () => addItemById(t.productId);

  const thumbs = document.getElementById('tsThumbs');
  if (thumbs) {
    thumbs.innerHTML = t.images.map((src, n) => `<img src="${src}" class="${n === 0 ? 'active' : ''}" alt="${t.title}" onclick="swapThemeImg(this,'${src}')" />`).join('');
  }
}
window.selectTheme = selectTheme;

function swapThemeImg(el, src) {
  const img = document.getElementById('tsMainImg');
  if (img) img.src = src;
  document.querySelectorAll('#tsThumbs img').forEach((x) => x.classList.remove('active'));
  el.classList.add('active');
}
window.swapThemeImg = swapThemeImg;

// ── Swiper 3D Coverflow ──
function renderCoverflow() {
  const wrap = document.getElementById('coverflowWrapper');
  if (!wrap) return;
  wrap.innerHTML = gallery.map((g, i) => `
    <div class="swiper-slide cf-slide" onclick="openLightbox(${i})">
      <img src="${g.src}" alt="${g.title}" loading="lazy" />
      <div class="cf-cap"><strong>${g.title}</strong><span>${g.sub}</span></div>
    </div>
  `).join('');
  if (typeof Swiper !== 'undefined') {
    new Swiper('.lux-coverflow', {
      effect: 'coverflow', grabCursor: true, centeredSlides: true, slidesPerView: 'auto', loop: true,
      autoplay: { delay: 2900, disableOnInteraction: false },
      coverflowEffect: { rotate: 24, stretch: 0, depth: 185, modifier: 1, slideShadows: true },
      pagination: { el: '.cf-dots', clickable: true }
    });
  }
}

// ── Reels & Local Uploader ──
function renderReels() {
  const grid = document.getElementById('reelsGrid');
  if (!grid) return;
  grid.innerHTML = reels.map((r, i) => `
    <article class="reel-card tilt-card" onclick="openVideoModal(${i})">
      ${r.blobUrl ? `<video src="${r.blobUrl}" muted loop playsinline autoplay></video>` : `<img src="${r.poster}" alt="${r.title}" loading="lazy" />`}
      <div class="rc-scrim">
        <span class="rc-tag">${r.tag || 'REEL'}</span>
        <span class="rc-play"><span class="material-symbols-outlined fill-icon">play_arrow</span></span>
        <div class="rc-bot"><h3>${r.title}</h3><p>${r.desc || ''}</p></div>
      </div>
    </article>
  `).join('');
}

function initUploaders() {
  document.getElementById('addVideoInput')?.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    files.forEach((f) => reels.unshift({
      id: `v-${Date.now()}-${Math.random()}`, title: f.name.replace(/\.[^.]+$/, ''),
      desc: 'فيديو مضاف مباشرةً داخل المسرح', tag: 'VIDEO', poster: 'images/ig/buffet_lilac.jpg',
      blobUrl: URL.createObjectURL(f), igUrl: IG_URL
    }));
    renderReels(); toast(`تمت إضافة ${files.length} فيديو ✨`); e.target.value = '';
  });
  document.getElementById('addPhotosInput')?.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    files.forEach((f) => gallery.unshift({ src: URL.createObjectURL(f), cat: 'trays', title: f.name.replace(/\.[^.]+$/, ''), sub: 'صورة مضافة' }));
    renderFilmstrips(); renderGallery('all'); toast(`تمت إضافة ${files.length} صورة للمعرض ✨`); e.target.value = '';
  });
}

// ── Full 24-Photo Gallery ──
function renderGallery(filter = 'all') {
  const grid = document.getElementById('galleryGrid');
  if (!grid) return;
  visibleGallery = filter === 'all' ? gallery : gallery.filter((g) => g.cat === filter);
  grid.innerHTML = visibleGallery.map((g, i) => `
    <div class="mw-tile" onclick="openVisibleLightbox(${i})">
      <img src="${g.src}" alt="${g.title}" loading="lazy" />
      <div class="mw-ov"><strong>${g.title}</strong><span>${g.sub}</span></div>
    </div>
  `).join('');
}

function initGalleryFilters() {
  const wrap = document.getElementById('galleryFilters');
  wrap?.addEventListener('click', (e) => {
    const btn = e.target.closest('.fp');
    if (!btn) return;
    wrap.querySelectorAll('.fp').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderGallery(btn.dataset.gf);
  });
}

function jumpToGallery(cat) {
  const btn = document.querySelector(`#galleryFilters [data-gf="${cat}"]`);
  if (btn) btn.click();
  document.getElementById('galleryFilters')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
window.jumpToGallery = jumpToGallery;

// ── Basket ──
function addItemById(id) {
  const p = products.find((x) => Number(x.id) === Number(id)) || products[0];
  if (!p) return;
  const ex = cart.find((i) => Number(i.id) === Number(p.id));
  if (ex) ex.qty += 1; else cart.push({ ...p, qty: 1 });
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartUI(); renderCart();
  toast(`تمت إضافة "${p.name}" إلى اختياراتك ✨`);
}
window.addItemById = addItemById;
function removeCart(id) { cart = cart.filter((i) => Number(i.id) !== Number(id)); localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartUI(); renderCart(); }
window.removeCart = removeCart;
function qtyCart(id, d) { const i = cart.find((x) => Number(x.id) === Number(id)); if (!i) return; i.qty = Math.max(1, i.qty + d); localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartUI(); renderCart(); }
window.qtyCart = qtyCart;

function updateCartUI() {
  const n = cart.reduce((s, i) => s + i.qty, 0);
  const el = document.getElementById('cartCount');
  if (el) { el.textContent = n; el.classList.toggle('show', n > 0); }
  const ft = document.getElementById('cartFooter');
  if (ft) ft.style.display = cart.length ? 'block' : 'none';
}

function renderCart() {
  const box = document.getElementById('cartItems');
  if (!box) return;
  if (!cart.length) { box.innerHTML = `<div class="c-empty">لم تختر تشكيلات بعد — أضف من الأقسام أو الثيمات 🍫</div>`; return; }
  box.innerHTML = cart.map((i) => `
    <div class="c-item">
      <img src="${i.image}" alt="${i.name}" />
      <div class="c-info"><strong>${i.name}</strong><span>${i.priceLabel || 'حسب الطلب'}</span>
        <div class="c-qty"><button type="button" onclick="qtyCart(${i.id},-1)">−</button><span>${i.qty}</span><button type="button" onclick="qtyCart(${i.id},1)">+</button></div>
      </div>
      <button type="button" onclick="removeCart(${i.id})">✕</button>
    </div>
  `).join('');
}

function initCart() {
  const ov = document.getElementById('cartOverlay');
  const dr = document.getElementById('cartSidebar');
  const open = () => { ov?.classList.add('open'); dr?.classList.add('open'); renderCart(); document.body.style.overflow = 'hidden'; };
  const close = () => { ov?.classList.remove('open'); dr?.classList.remove('open'); document.body.style.overflow = ''; };
  document.getElementById('cartToggle')?.addEventListener('click', open);
  ov?.addEventListener('click', close);
  document.getElementById('closeCart')?.addEventListener('click', close);
}

function cartText() { return ['مرحباً NaNa Corner 🍫✨', 'أرغب بالاستفسار عن:', '', ...cart.map((i, k) => `${k + 1}. ${i.name} × ${i.qty}`), '', 'شكراً لكم 🌹'].join('\n'); }
function copyCart() { navigator.clipboard?.writeText(cartText()); toast('تم نسخ ملخص الطلب 📋'); }
window.copyCart = copyCart;
function sendCartWA() { navigator.clipboard?.writeText(cartText()).catch(() => {}); toast('تم نسخ الطلب وفتح واتساب 💬'); window.open(WA_URL, '_blank', 'noopener'); }
window.sendCartWA = sendCartWA;

// ── Lightbox & Video Modal ──
function initLightbox() {
  const m = document.getElementById('lightboxModal');
  document.getElementById('lbClose')?.addEventListener('click', () => { m?.classList.remove('open'); document.body.style.overflow = ''; });
  document.getElementById('lbPrev')?.addEventListener('click', () => openVisibleLightbox(lbIdx - 1));
  document.getElementById('lbNext')?.addEventListener('click', () => openVisibleLightbox(lbIdx + 1));
  m?.addEventListener('click', (e) => { if (e.target === m) { m.classList.remove('open'); document.body.style.overflow = ''; } });
  document.addEventListener('keydown', (e) => {
    if (!m?.classList.contains('open')) return;
    if (e.key === 'Escape') { m.classList.remove('open'); document.body.style.overflow = ''; }
    if (e.key === 'ArrowLeft') openVisibleLightbox(lbIdx + 1);
    if (e.key === 'ArrowRight') openVisibleLightbox(lbIdx - 1);
  });
}
function openVisibleLightbox(i) {
  if (!visibleGallery.length) return;
  lbIdx = (i + visibleGallery.length) % visibleGallery.length;
  const g = visibleGallery[lbIdx];
  document.getElementById('lbImage').src = g.src;
  document.getElementById('lbTitle').textContent = g.title;
  document.getElementById('lbDesc').textContent = g.sub;
  document.getElementById('lightboxModal')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
window.openVisibleLightbox = openVisibleLightbox;
function openLightbox(i) { visibleGallery = gallery; openVisibleLightbox(i); }
window.openLightbox = openLightbox;

function initVideoModal() {
  const m = document.getElementById('videoModal');
  const close = () => { m?.classList.remove('open'); document.getElementById('videoStage').innerHTML = ''; document.body.style.overflow = ''; };
  document.getElementById('vidClose')?.addEventListener('click', close);
  m?.addEventListener('click', (e) => { if (e.target === m) close(); });
}
function openVideoModal(i) {
  const r = reels[i]; if (!r) return;
  document.getElementById('vidTitle').textContent = r.title;
  document.getElementById('vidDesc').textContent = r.desc || '';
  document.getElementById('vidIgLink').href = r.igUrl || IG_URL;
  const st = document.getElementById('videoStage');
  st.innerHTML = r.blobUrl
    ? `<video src="${r.blobUrl}" controls autoplay playsinline></video>`
    : `<iframe src="${r.embedUrl}" title="${r.title}" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen style="background:#fff;"></iframe>`;
  document.getElementById('videoModal')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
window.openVideoModal = openVideoModal;

// ── Booking ──
function handleBooking(e) {
  e.preventDefault();
  const msg = [
    'مرحباً NaNa Corner 🍫✨',
    `• الاسم: ${document.getElementById('bkName').value.trim()}`,
    `• الجوال: ${document.getElementById('bkPhone').value.trim() || '—'}`,
    `• المناسبة: ${document.getElementById('bkEvent').value}`,
    `• التاريخ: ${document.getElementById('bkDate').value || 'سيتم تحديده'}`,
    `• الخدمة: ${document.getElementById('bkService').value}`,
    `• الملاحظات: ${document.getElementById('bkNotes').value.trim() || '—'}`
  ].join('\n');
  navigator.clipboard?.writeText(msg).catch(() => {});
  toast('تم نسخ تفاصيل الحجز وفتح واتساب NaNa Corner ✨');
  window.open(WA_URL, '_blank', 'noopener');
}
window.handleBooking = handleBooking;

// ── 3D Mouse Tilt ──
function initTilt() {
  if (!window.matchMedia('(hover: hover)').matches) return;
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.tilt-card');
    document.querySelectorAll('.tilt-card.tilting').forEach((c) => {
      if (c !== card) { c.classList.remove('tilting'); c.style.transform = ''; }
    });
    if (!card) return;
    card.classList.add('tilting');
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = `perspective(950px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  }, { passive: true });
}

// ── GSAP Scroll-Driven Parallax & Reveals ──
function initGSAP() {
  if (typeof gsap === 'undefined') return;
  if (typeof ScrollTrigger !== 'undefined') gsap.registerPlugin(ScrollTrigger);

  gsap.from('.hero-copy > *', { y: 34, opacity: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out', delay: 0.5 });
  gsap.from('.hero-stage .hcard', { scale: 0.88, opacity: 0, duration: 1, stagger: 0.14, ease: 'power3.out', delay: 0.65 });

  // True scroll-linked parallax on hero showcase cards!
  document.querySelectorAll('[data-parallax]').forEach((el) => {
    const amt = Number(el.dataset.parallax) || 30;
    gsap.to(el, {
      y: amt,
      ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 }
    });
  });

  // Scroll-scrubbed gentle drift on ticker
  gsap.to('#scrollMarquee', {
    x: -140,
    ease: 'none',
    scrollTrigger: { trigger: '.gold-marquee', start: 'top bottom', end: 'bottom top', scrub: 1.2 }
  });

  // Staggered scroll reveals for every section
  gsap.utils.toArray('.reveal-up').forEach((el) => {
    gsap.from(el, {
      y: 44, opacity: 0, duration: 0.85, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 86%', once: true }
    });
  });
}

function toast(msg) {
  const stack = document.getElementById('toastStack');
  if (!stack) return;
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  stack.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.3s'; setTimeout(() => t.remove(), 300); }, 3000);
}
window.toast = toast;
