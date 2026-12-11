/* ============================================================
   App: home page, editor, panel, export. Koi data server par
   nahi jata. Sab kuch sirf is page ki memory mein rehta hai.
   ============================================================ */
(function () {
  'use strict';
  const E = window.Engine, TPL = window.TEMPLATES, C = window.APP_CONFIG;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- translations ---------- */
  const UI = {
    ur: {
      home_title: 'اپنا دعوتی کارڈ خود بنائیں',
      home_sub: 'ٹیمپلیٹ چنیں، ہر چیز اپنی مرضی سے بدلیں، اور واٹس ایپ پر بھیج دیں',
      search_ph: 'کارڈ تلاش کریں… مثلاً مہندی سبز، ولیمہ محراب',
      search_ph_wish: 'کارڈ تلاش کریں… مثلاً عید، سالگرہ، شکریہ',
      feat_title: '✦ مکمل شادی سیٹ — تینوں دعوتیں ایک جگہ',
      feat_sub: 'مہندی، بارات اور ولیمہ — تینوں تقریبات ایک ہی کارڈ پر، ایک ہی انداز میں۔',
      feat_btn: 'تینوں والے کارڈ دیکھیں',
      step1_t: 'ڈیزائن چنیں', step1_s: '238 میں سے اپنی پسند کا کارڈ چنیں — یا صرف پریمیم دیکھیں۔',
      step1_s_wish: '84 میں سے اپنی پسند کا کارڈ چنیں — یا صرف پریمیم دیکھیں۔',
      step2_t: 'نام اور تفصیل بدلیں', step2_s: 'نام، تاریخ، مقام اور رنگ اپنی مرضی سے لکھیں۔',
      step2_s_wish: 'مبارکباد، پیغام اور نام اپنی مرضی سے لکھیں۔',
      step3_t: 'ڈاؤن لوڈ / شیئر کریں', step3_s: 'PNG یا PDF میں محفوظ کریں، یا سیدھا واٹس ایپ پر بھیجیں۔',
      stat_designs: 'ڈیزائن', stat_cats: 'کیٹیگریز', stat_set: 'مکمل سیٹ',
      cat_all: 'سب', cat_mehndi: 'مہندی', cat_barat: 'بارات', cat_walima: 'ولیمہ', cat_nikah: 'نکاح',
      cat_engagement: 'منگنی', cat_birthday: 'سالگرہ', cat_complete: 'مکمل شادی سیٹ', cat_royal: 'شاہی', cat_mayoun: 'مایوں',
      cat_sangeet: 'سنگیت', cat_aqeeqa: 'عقیقہ', cat_anniversary: 'سالگرہِ شادی', cat_housewarming: 'نئے گھر کی دعا',
      cat_premium: '★ پریمیم', cat_blank: 'خالی کارڈ',
      mode_invite: '💌 دعوتی کارڈ', mode_wish: '🎉 مبارکبادی کارڈ',
      cat_w_eid: 'عید', cat_w_ramadan: 'رمضان', cat_w_birthday: 'سالگرہ',
      cat_w_congrats: 'مبارکباد', cat_w_thanks: 'شکریہ', cat_w_getwell: 'صحت یابی',
      cat_w_photo: 'تصویر والی',
      no_result: 'اس تلاش پر کوئی کارڈ نہیں ملا — کوئی اور لفظ آزمائیں۔',
      view_all: 'سب دیکھیں',
      privacy: '🔒 آپ کا سارا ڈیٹا صرف آپ کے براؤزر میں رہتا ہے۔ ہم کچھ بھی سرور پر اپلوڈ نہیں کرتے، اور صفحہ بند کرتے ہی سب ختم ہو جاتا ہے۔',
      back: 'واپس', undo: 'کالعدم', redo: 'دوبارہ',
      download: 'ڈاؤن لوڈ', png: 'PNG تصویر', pnghd: 'PNG (HD)', pdf: 'PDF', share: 'واٹس ایپ / شیئر',
      t_text: 'متن', t_image: 'تصویر', t_shape: 'شکلیں', t_bg: 'بیک گراؤنڈ',
      sh_rect: 'چوکور', sh_ellipse: 'گول', sh_line: 'لکیر', sh_frame: 'بارڈر', sh_divider: 'ڈیوائیڈر',
      sh_star: 'ستارہ', sh_crescent: 'ہلال', sh_arch: 'محراب',
      hint: 'ترمیم کے لیے کارڈ پر کسی چیز کو ٹچ کریں۔ متن لکھنے کے لیے اس پر ڈبل ٹیپ کریں۔',
      text: 'عبارت', font: 'فونٹ', size: 'سائز', color: 'رنگ', align: 'ترتیب',
      left: 'بائیں', center: 'درمیان', right: 'دائیں', bold: 'موٹا', italic: 'ترچھا',
      lh: 'لائن فاصلہ', spacing: 'حروف فاصلہ', shadow: 'سایہ', opacity: 'شفافیت', rotate: 'گھمائیں',
      dup: 'نقل', del: 'حذف', front: 'اوپر', back_: 'نیچے',
      fill: 'بھرائی', stroke: 'کنارہ', strokew: 'موٹائی', radius: 'گولائی',
      img_change: 'تصویر بدلیں', mask: 'شکل', m_rect: 'چوکور', m_round: 'نرم کونے', m_circle: 'گول', m_arch: 'محراب',
      fit: 'فٹ', cover: 'بھر دیں', contain: 'پوری',
      bg_type: 'قسم', solid: 'سادہ', gradient: 'گریڈیئنٹ', image: 'تصویر',
      color1: 'رنگ 1', color2: 'رنگ 2', angle: 'زاویہ', bg_upload: 'بیک گراؤنڈ تصویر چنیں', overlay: 'اندھیرا',
      bg_photo: 'تصویری بیک گراؤنڈ', bg_upload_photo: '📷 اپنی تصویر لگائیں', bg_samples: 'تیار تصاویر',
      bg_blur: 'تصویر نرم کریں', bg_fit: 'تصویر کی فٹنگ', bg_remove: 'تصویر ہٹائیں', fit_cover: 'کارڈ بھر دیں', fit_contain: 'پوری تصویر',
      presets: 'تیار رنگ',
      toast_saved: 'ڈاؤن لوڈ ہو گیا ✓',
      toast_share: 'تصویر محفوظ ہو گئی ہے۔ اب واٹس ایپ کھول کر بھیج دیں۔',
      install: '⬇ ایپ انسٹال کریں',
      install_ios: 'ایپ انسٹال کرنے کے لیے Share بٹن دبائیں، پھر "Add to Home Screen" چنیں۔',
      install_menu: 'براؤزر مینیو (⋮) سے "Install app" چنیں۔',
      install_done: 'ایپ انسٹال ہو گئی ✓',
      leave: 'کارڈ میں کی گئی تبدیلیاں ختم ہو جائیں گی۔ واپس جائیں؟',
      new_text: 'یہاں لکھیں', working: 'تیار ہو رہا ہے…', err: 'کچھ مسئلہ ہو گیا، دوبارہ کوشش کریں'
    },
    en: {
      home_title: 'Design your own invitation card',
      home_sub: 'Pick a template, change anything you like, and send it on WhatsApp',
      search_ph: 'Search cards… e.g. mehndi green, walima arch',
      search_ph_wish: 'Search cards… e.g. eid, birthday, thank you',
      feat_title: '✦ Complete Wedding Set — all three in one place',
      feat_sub: 'Mehndi, Barat & Walima — all three celebrations on one card, in one matching style.',
      feat_btn: 'See the 3-in-1 cards',
      step1_t: 'Pick a design', step1_s: 'Choose from 238 cards — or browse Premium only.',
      step1_s_wish: 'Choose from 84 cards — or browse Premium only.',
      step2_t: 'Make it yours', step2_s: 'Edit the names, date, venue and colours your way.',
      step2_s_wish: 'Edit the greeting, message and name your way.',
      step3_t: 'Download or share', step3_s: 'Save as PNG or PDF, or send straight to WhatsApp.',
      stat_designs: 'designs', stat_cats: 'categories', stat_set: 'wedding set',
      cat_all: 'All', cat_mehndi: 'Mehndi', cat_barat: 'Barat', cat_walima: 'Walima', cat_nikah: 'Nikah',
      cat_engagement: 'Engagement', cat_birthday: 'Birthday', cat_complete: 'Complete Wedding', cat_royal: 'Royal', cat_mayoun: 'Mayoun',
      cat_sangeet: 'Sangeet', cat_aqeeqa: 'Aqeeqa', cat_anniversary: 'Anniversary', cat_housewarming: 'Housewarming',
      cat_premium: '★ Premium', cat_blank: 'Blank card',
      mode_invite: '💌 Invitations', mode_wish: '🎉 Wishing Cards',
      cat_w_eid: 'Eid', cat_w_ramadan: 'Ramadan', cat_w_birthday: 'Birthday',
      cat_w_congrats: 'Congratulations', cat_w_thanks: 'Thank You', cat_w_getwell: 'Get Well Soon',
      cat_w_photo: 'Photo Wishes',
      no_result: 'No card matched that search — try another word.',
      view_all: 'View all',
      privacy: '🔒 All your data stays in your browser. Nothing is uploaded to any server, and everything disappears when you close the page.',
      back: 'Back', undo: 'Undo', redo: 'Redo',
      download: 'Download', png: 'PNG image', pnghd: 'PNG (HD)', pdf: 'PDF', share: 'WhatsApp / Share',
      t_text: 'Text', t_image: 'Image', t_shape: 'Shapes', t_bg: 'Background',
      sh_rect: 'Rectangle', sh_ellipse: 'Circle', sh_line: 'Line', sh_frame: 'Border', sh_divider: 'Divider',
      sh_star: 'Star', sh_crescent: 'Crescent', sh_arch: 'Arch',
      hint: 'Tap anything on the card to edit it. Double-tap a text to type.',
      text: 'Text', font: 'Font', size: 'Size', color: 'Color', align: 'Align',
      left: 'Left', center: 'Center', right: 'Right', bold: 'Bold', italic: 'Italic',
      lh: 'Line height', spacing: 'Letter space', shadow: 'Shadow', opacity: 'Opacity', rotate: 'Rotate',
      dup: 'Duplicate', del: 'Delete', front: 'Bring front', back_: 'Send back',
      fill: 'Fill', stroke: 'Outline', strokew: 'Thickness', radius: 'Rounding',
      img_change: 'Change image', mask: 'Shape', m_rect: 'Square', m_round: 'Soft', m_circle: 'Circle', m_arch: 'Arch',
      fit: 'Fit', cover: 'Fill', contain: 'Whole',
      bg_type: 'Type', solid: 'Solid', gradient: 'Gradient', image: 'Image',
      color1: 'Color 1', color2: 'Color 2', angle: 'Angle', bg_upload: 'Choose background image', overlay: 'Darken',
      bg_photo: 'Photo background', bg_upload_photo: '📷 Upload your own photo', bg_samples: 'Ready-made photos',
      bg_blur: 'Soften photo', bg_fit: 'Photo fit', bg_remove: 'Remove photo', fit_cover: 'Fill card', fit_contain: 'Whole photo',
      presets: 'Presets',
      toast_saved: 'Downloaded ✓',
      toast_share: 'Image saved. Now open WhatsApp and send it.',
      install: '⬇ Install App',
      install_ios: 'To install: tap Share, then "Add to Home Screen".',
      install_menu: 'Choose "Install app" from the browser menu (⋮).',
      install_done: 'App installed ✓',
      leave: 'Your changes to this card will be lost. Go back?',
      new_text: 'Type here', working: 'Preparing…', err: 'Something went wrong, please try again'
    }
  };

  const S = {
    lang: 'en', mode: 'invite', cat: 'all', tpl: null, doc: null, sel: null, q: '',
    undo: [], redo: [], drag: null, guides: null, scale: 1, fileMode: null, timer: null, dirty: false
  };
  const CATS = ['all', 'premium', 'royal', 'complete', 'mehndi', 'barat', 'walima', 'nikah', 'engagement', 'mayoun', 'sangeet', 'aqeeqa', 'anniversary', 'birthday', 'housewarming', 'blank'];
  const SECTIONS = ['royal', 'complete', 'mehndi', 'barat', 'walima', 'nikah', 'engagement', 'mayoun', 'sangeet', 'aqeeqa', 'anniversary', 'birthday', 'housewarming', 'blank'];
  /* Wishing cards: alag duniya — apni categories, apne templates, apni vibe */
  const WCATS = ['all', 'premium', 'w_eid', 'w_ramadan', 'w_birthday', 'w_congrats', 'w_thanks', 'w_getwell', 'w_photo'];
  const WSECTIONS = ['w_eid', 'w_ramadan', 'w_birthday', 'w_congrats', 'w_thanks', 'w_getwell', 'w_photo'];
  const inMode = x => (x.kind || 'invite') === S.mode;
  /* Editor mein "ready-made photos" — Unsplash, pehle se check ki hui tasveerein */
  const U200 = id => 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=200&q=70';
  const U1080 = id => 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=1080&q=80';
  const BG_PHOTOS = [
    { name: { ur: 'دلہا دلہن', en: 'Couple' }, id: 'photo-1519741497674-611481863552' },
    { name: { ur: 'شادی کا راستہ', en: 'Aisle' }, id: 'photo-1469371670807-013ccf25f16a' },
    { name: { ur: 'گلاب', en: 'Rose' }, id: 'photo-1518895949257-7621c3c786d7' },
    { name: { ur: 'پھولوں کا دل', en: 'Floral heart' }, id: 'photo-1526047932273-341f2a7631f9' },
    { name: { ur: 'ہاتھ میں ہاتھ', en: 'Holding hands' }, id: 'photo-1520854221256-17451cc331bf' },
    { name: { ur: 'پیلے پھول', en: 'Yellow flowers' }, id: 'photo-1490750967868-88aa4486c946' },
    { name: { ur: 'دعوت کی میز', en: 'Reception table' }, id: 'photo-1519225421980-715cb0215aed' }
  ];
  const t = k => (UI[S.lang][k] != null ? UI[S.lang][k] : UI.en[k] || k);
  const nm = o => o[S.lang] || o.en;
  const cv = $('#cv'), ctx = cv.getContext('2d');
  const uid = () => 'o' + Math.random().toString(36).slice(2, 9);

  const fontsReady = Promise.race([E.loadAllFonts(), new Promise(r => setTimeout(r, 4500))]);

  /* ---------- helpers ---------- */
  const hex = (v, d) => (/^#[0-9a-f]{6}$/i.test(v || '') ? v : d);
  function toast(msg, ms) {
    const el = $('#toast'); el.textContent = msg; el.classList.remove('hidden');
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.add('hidden'), ms || 2600);
  }
  const snap = () => JSON.stringify(S.doc, (k, v) => (k[0] === '_' ? undefined : v));
  const getSel = () => S.doc && S.sel ? S.doc.objects.find(o => o.id === S.sel) : null;

  /* ---------- language ---------- */
  function applyI18n() {
    document.documentElement.lang = S.lang;
    document.documentElement.dir = S.lang === 'ur' ? 'rtl' : 'ltr';
    document.body.classList.toggle('en', S.lang === 'en');
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
    $('#brandName').textContent = nm(C.name);
    $('#langBtn').textContent = S.lang === 'ur' ? 'English' : 'اردو';
    const sr = $('#search'); if (sr) sr.placeholder = t(S.mode === 'wish' ? 'search_ph_wish' : 'search_ph');
    /* Wishing mode mein steps ki copy bhi alag — sirf count aur field wali line */
    const s1s = $('[data-i18n="step1_s"]'); if (s1s && S.mode === 'wish') s1s.textContent = t('step1_s_wish');
    const s2s = $('[data-i18n="step2_s"]'); if (s2s && S.mode === 'wish') s2s.textContent = t('step2_s_wish');
    document.title = nm(C.name) + ' — ' + nm(C.tagline);
    buildShapeMenu();
  }
  function setLang(l) {
    S.lang = l; applyI18n(); renderHome();
    if (S.doc) { $('#tplName').textContent = nm(S.tpl.name); buildPanel(); }
  }

  /* ---------- home ---------- */
  const catCount = c => {
    const list = TPL.filter(inMode);
    if (c === 'all') return list.length;
    if (c === 'premium') return list.filter(x => x.premium).length;
    return list.filter(x => x.cat === c).length;
  };
  function cardHTML(x) {
    const badge = x.badge ? '<em class="badge' + (x.premium ? ' prem' : '') + '">' + x.badge + '</em>' : '';
    return '<button class="tcard" data-id="' + x.id + '">' + badge + '<canvas></canvas><span>' + nm(x.name) + '</span></button>';
  }
  function drawThumb(canvas, tpl) {
    canvas.width = 432; canvas.height = 576;
    try { E.render(canvas.getContext('2d'), tpl.build(S.lang), { scale: 0.4, forExport: true }); } catch (e) { /* ignore */ }
  }
  /* Thumbnails sirf tab bante hain jab nazar aayen — 200+ cards par bhi page halka rehta hai */
  let thumbIO = null;
  function watchThumbs() {
    if (thumbIO) thumbIO.disconnect();
    const draw = b => {
      const tpl = TPL.find(x => x.id === b.dataset.id);
      if (tpl && !b.dataset.done) { b.dataset.done = '1'; drawThumb($('canvas', b), tpl); }
    };
    if (!('IntersectionObserver' in window)) { $$('#grid .tcard').forEach(draw); return; }
    thumbIO = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { draw(en.target); thumbIO.unobserve(en.target); }
    }), { rootMargin: '400px' });
    $$('#grid .tcard').forEach(b => thumbIO.observe(b));
  }
  /* Category ya feature button dabate hi purani search saaf — warna
     chhupa hua search nayi category ko khaali dikhata hai */
  function clearSearch() {
    S.q = '';
    const sr = $('#search'); if (sr) sr.value = '';
  }
  function renderHome() {
    /* Category khuli ho to sirf cards dikhein — steps gayab */
    $('#home').classList.toggle('catview', S.cat !== 'all');
    const cs = $('#catSelect');
    const modeCats = S.mode === 'wish' ? WCATS : CATS;
    if (cs) cs.innerHTML = modeCats.map(c =>
      '<option value="' + c + '"' + (S.cat === c ? ' selected' : '') + '>' + t('cat_' + c) + ' (' + catCount(c) + ')</option>').join('');
    const q = (S.q || '').trim().toLowerCase();
    const match = x => !q || (nm(x.name) + ' ' + x.name.en + ' ' + x.name.ur + ' ' + x.cat).toLowerCase().includes(q);
    let html = '';
    if (S.cat === 'all' && !q) {
      (S.mode === 'wish' ? WSECTIONS : SECTIONS).forEach(c => {
        const list = TPL.filter(x => x.cat === c && inMode(x));
        if (!list.length) return;
        html += '<section class="catsec"><div class="cathead"><h2>' + t('cat_' + c) + ' <i>' + list.length + '</i></h2>' +
          '<button class="linklike" data-cat="' + c + '">' + t('view_all') + ' (' + list.length + ') →</button></div>' +
          '<div class="grid">' + list.slice(0, 4).map(cardHTML).join('') + '</div></section>';
      });
    } else {
      const inCat = x => inMode(x) && (S.cat === 'all' || (S.cat === 'premium' ? !!x.premium : x.cat === S.cat));
      const list = TPL.filter(x => inCat(x) && match(x));
      html = list.length
        ? '<div class="grid">' + list.map(cardHTML).join('') + '</div>'
        : '<p class="noresult">' + t('no_result') + '</p>';
    }
    $('#grid').innerHTML = html;
    fontsReady.then(watchThumbs);
  }

  /* ---------- editor open / close ---------- */
  async function openEditor(tpl) {
    await fontsReady;
    S.tpl = tpl; S.doc = tpl.build(S.lang); S.sel = null;
    S.undo = [snap()]; S.redo = []; S.dirty = false;
    $('#tplName').textContent = nm(tpl.name);
    $('#home').classList.add('hidden'); $('#editor').classList.remove('hidden');
    window.scrollTo(0, 0);
    fit(); buildPanel(); redraw(); updateUndoBtns();
  }
  function closeEditor() {
    if (S.undo.length > 1 && !confirm(t('leave'))) return;
    S.doc = null; S.sel = null; S.undo = []; S.redo = [];
    $('#editor').classList.add('hidden'); $('#home').classList.remove('hidden');
  }

  /* ---------- drawing ---------- */
  let queued = false;
  function redraw() {
    if (!S.doc || queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (!S.doc) return;
      E.render(ctx, S.doc, { scale: 1, sel: S.sel, hs: 1 / S.scale, guides: S.guides });
    });
  }
  function fit() {
    const st = $('#stage'), pad = 16;
    const aw = st.clientWidth - pad * 2, ah = st.clientHeight - pad * 2;
    if (aw <= 0 || ah <= 0) return;
    const sc = Math.max(0.05, Math.min(aw / E.W, ah / E.H));
    cv.style.width = E.W * sc + 'px'; cv.style.height = E.H * sc + 'px';
    S.scale = sc; redraw();
  }
  new ResizeObserver(fit).observe($('#stage'));
  window.addEventListener('resize', fit);
  /* Tasveer load hote hi: editor khula ho to card dobara banayein,
     warna home par nazar aane wale photo-thumbnails dobara banayein. */
  E.onImageLoad = () => {
    if (S.doc) { redraw(); return; }
    if ($('#home').classList.contains('hidden')) return;
    clearTimeout(E._tl);
    E._tl = setTimeout(() => {
      $$('#grid .tcard').forEach(b => {
        if (!b.dataset.done) return;
        const r = b.getBoundingClientRect();
        if (r.top < innerHeight + 200 && r.bottom > -200) {
          drawThumb($('canvas', b), TPL.find(x => x.id === b.dataset.id));
        }
      });
    }, 120);
  };
  if (document.fonts && document.fonts.addEventListener) {
    document.fonts.addEventListener('loadingdone', () => {
      redraw();
      clearTimeout(S.ft); S.ft = setTimeout(() => { if (!S.doc) renderHome(); }, 150);
    });
  }

  /* ---------- history ---------- */
  function updateUndoBtns() {
    $('#btnUndo').disabled = S.undo.length < 2; $('#btnRedo').disabled = !S.redo.length;
  }
  function commit() {
    clearTimeout(S.timer);
    const s = snap();
    if (s !== S.undo[S.undo.length - 1]) {
      S.undo.push(s); if (S.undo.length > 60) S.undo.shift(); S.redo = [];
    }
    updateUndoBtns();
  }
  function commitSoon() { clearTimeout(S.timer); S.timer = setTimeout(commit, 600); }
  function restore(s) {
    S.doc = JSON.parse(s);
    if (S.sel && !S.doc.objects.find(o => o.id === S.sel)) S.sel = null;
    buildPanel(); redraw(); updateUndoBtns();
  }
  function undo() { commit(); if (S.undo.length > 1) { S.redo.push(S.undo.pop()); restore(S.undo[S.undo.length - 1]); } }
  function redo() { if (S.redo.length) { const s = S.redo.pop(); S.undo.push(s); restore(s); } }

  /* ---------- adding things ---------- */
  function select(id) { S.sel = id; buildPanel(); redraw(); }
  function addObj(o) { S.doc.objects.push(o); commit(); select(o.id); }
  function addText() {
    const u = S.lang === 'ur';
    const o = {
      id: uid(), type: 'text', text: t('new_text'), x: 240, y: 600, w: 600, size: u ? 60 : 80,
      font: u ? 'Noto Nastaliq Urdu' : 'Great Vibes', color: dark() ? '#ffffff' : '#222222', align: 'center',
      bold: false, italic: false, lh: u ? 1.9 : 1.3, spacing: 0, opacity: 1, rot: 0, shadow: false, dir: 'auto'
    };
    addObj(o); E.ensureDocFonts(S.doc).then(redraw);
  }
  function dark() {
    const bg = S.doc.bg, c = hex(bg.c1, '#ffffff');
    const n = parseInt(c.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    return (r * 299 + g * 587 + b * 114) / 1000 < 130;
  }
  const SHAPES = {
    rect: [420, 260, { fill: '#d4af37', radius: 20 }],
    ellipse: [300, 300, { fill: '#d4af37' }],
    line: [500, 8, { stroke: '#d4af37', sw: 5 }],
    frame: [920, 1260, { stroke: '#d4af37', sw: 6 }],
    divider: [520, 30, { stroke: '#d4af37', sw: 3 }],
    star: [200, 200, { fill: '#d4af37' }],
    crescent: [240, 240, { fill: '#d4af37', rot: -20 }],
    arch: [420, 560, { stroke: '#d4af37', sw: 6 }]
  };
  function addShape(kind) {
    const d = SHAPES[kind];
    const o = Object.assign({
      id: uid(), type: 'shape', shape: kind, x: Math.round((E.W - d[0]) / 2), y: Math.round((E.H - d[1]) / 2),
      w: d[0], h: d[1], fill: '', stroke: '', sw: 4, radius: 0, opacity: 1, rot: 0
    }, d[2]);
    addObj(o);
  }
  function buildShapeMenu() {
    const m = $('#shapeMenu'); m.classList.add('shapes');
    m.innerHTML = Object.keys(SHAPES).map(k => '<button data-shape="' + k + '">' + t('sh_' + k) + '</button>').join('');
  }
  function pickFile(mode) { S.fileMode = mode; const f = $('#file'); f.value = ''; f.click(); }
  $('#file').addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    if (!file || !S.doc) return;
    try {
      const r = await E.addImageFile(file);
      if (S.fileMode === 'add') {
        let w = 560, h = Math.round(w * r.h / r.w);
        if (h > 760) { h = 760; w = Math.round(h * r.w / r.h); }
        addObj({
          id: uid(), type: 'image', img: r.key, x: Math.round((E.W - w) / 2), y: Math.round((E.H - h) / 2),
          w, h, mask: 'rect', fit: 'cover', stroke: '', sw: 0, opacity: 1, rot: 0
        });
      } else if (S.fileMode === 'replace') {
        const o = getSel(); if (o) { o.img = r.key; commit(); redraw(); }
      } else if (S.fileMode === 'bg') {
        S.doc.bg.type = 'image'; S.doc.bg.img = r.key;
        if (!S.doc.bg.overlay) S.doc.bg.overlay = 0.45;
        commit(); buildPanel(); redraw();
      }
    } catch (err) { toast(t('err')); }
  });

  /* ---------- pointer interaction ---------- */
  function pt(e) {
    const r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) * E.W / r.width, y: (e.clientY - r.top) * E.H / r.height };
  }
  function topHit(p) {
    const pad = 6 / S.scale;
    for (let i = S.doc.objects.length - 1; i >= 0; i--) {
      const o = S.doc.objects[i];
      if (!o.hidden && E.objHit(o, p.x, p.y, pad)) return o;
    }
    return null;
  }
  cv.addEventListener('pointerdown', e => {
    if (!S.doc) return;
    const p = pt(e), hs = 1 / S.scale, cur = getSel();
    if (cur) {
      const h = E.handleHit(cur, p.x, p.y, hs);
      if (h) {
        S.drag = { mode: h, id: cur.id, sx: p.x, sy: p.y, ox: cur.x, oy: cur.y, ow: cur.w, oh: E.objH(cur), moved: false };
        cv.setPointerCapture(e.pointerId); return;
      }
    }
    const hit = topHit(p);
    if (hit) {
      if (S.sel !== hit.id) { S.sel = hit.id; buildPanel(); }
      S.drag = { mode: 'move', id: hit.id, sx: p.x, sy: p.y, ox: hit.x, oy: hit.y, moved: false };
      cv.setPointerCapture(e.pointerId);
    } else if (S.sel) { S.sel = null; buildPanel(); }
    redraw();
  });
  cv.addEventListener('pointermove', e => {
    const d = S.drag; if (!d) return;
    const o = S.doc.objects.find(x => x.id === d.id); if (!o) return;
    const p = pt(e), dx = p.x - d.sx, dy = p.y - d.sy;
    if (!d.moved && Math.hypot(dx, dy) < 3 / S.scale) return;
    d.moved = true;
    if (d.mode === 'move') {
      let nx = d.ox + dx, ny = d.oy + dy; const h = E.objH(o), th = 10 / S.scale * 1.2;
      S.guides = null;
      if (Math.abs(nx + o.w / 2 - E.W / 2) < th) { nx = E.W / 2 - o.w / 2; S.guides = { v: true }; }
      if (Math.abs(ny + h / 2 - E.H / 2) < th) { ny = E.H / 2 - h / 2; S.guides = Object.assign(S.guides || {}, { h: true }); }
      o.x = Math.round(nx); o.y = Math.round(ny);
    } else if (d.mode === 'se') {
      const a = (o.rot || 0) * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
      const lx = dx * c + dy * s, ly = -dx * s + dy * c;
      const nw = Math.max(30, d.ow + lx), nh = o.type === 'text' ? d.oh : Math.max(6, d.oh + ly);
      const rx = nw - d.ow, ry = nh - d.oh;
      const ocx = d.ox + d.ow / 2, ocy = d.oy + d.oh / 2;
      const ncx = ocx + (rx / 2) * c - (ry / 2) * s, ncy = ocy + (rx / 2) * s + (ry / 2) * c;
      o.w = Math.round(nw); o.x = Math.round(ncx - nw / 2);
      if (o.type !== 'text') { o.h = Math.round(nh); o.y = Math.round(ncy - nh / 2); }
      else { o.y = Math.round(ncy - d.oh / 2); }
    } else if (d.mode === 'rot') {
      const h = E.objH(o), cx = o.x + o.w / 2, cy = o.y + h / 2;
      let ang = Math.atan2(p.y - cy, p.x - cx) * 180 / Math.PI + 90;
      if (ang > 180) ang -= 360;
      const sn = Math.round(ang / 15) * 15; if (Math.abs(ang - sn) < 4) ang = sn;
      o.rot = Math.round(ang);
    }
    redraw();
  });
  function endDrag() {
    const d = S.drag; if (!d) return;
    S.drag = null; S.guides = null;
    if (d.moved) { commit(); if (d.mode !== 'move') buildPanel(); }
    redraw();
  }
  cv.addEventListener('pointerup', endDrag);
  cv.addEventListener('pointercancel', endDrag);
  cv.addEventListener('dblclick', e => {
    if (!S.doc) return;
    const o = topHit(pt(e)); if (!o) return;
    select(o.id);
    if (o.type === 'text') { const ta = $('#panel textarea'); if (ta) { ta.focus(); ta.select(); } }
    else if (o.type === 'image') pickFile('replace');
  });
  document.addEventListener('keydown', e => {
    if (!S.doc || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const o = getSel(), k = e.key;
    if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? redo() : undo(); }
    else if ((e.ctrlKey || e.metaKey) && k.toLowerCase() === 'y') { e.preventDefault(); redo(); }
    else if (o && (e.ctrlKey || e.metaKey) && k.toLowerCase() === 'd') { e.preventDefault(); act('dup'); }
    else if (o && (k === 'Delete' || k === 'Backspace')) { e.preventDefault(); act('del'); }
    else if (o && k.startsWith('Arrow')) {
      e.preventDefault(); const st = e.shiftKey ? 20 : 2;
      if (k === 'ArrowLeft') o.x -= st; if (k === 'ArrowRight') o.x += st;
      if (k === 'ArrowUp') o.y -= st; if (k === 'ArrowDown') o.y += st;
      redraw(); commitSoon();
    }
  });

  /* ---------- panel ---------- */
  const PRESETS = [
    ['solid', '#fbf6ee'], ['solid', '#ffffff'], ['solid', '#0f5c4a'], ['solid', '#6b1022'], ['solid', '#14213d'], ['solid', '#111111'],
    ['gradient', '#0e6b45', '#06402a'], ['gradient', '#6b1022', '#3a0812'], ['gradient', '#6a11cb', '#ff2e93'],
    ['gradient', '#0b3d46', '#06262c'], ['gradient', '#f6d365', '#fda085'], ['gradient', '#fbc2eb', '#a6c1ee']
  ];
  const rng = (label, p, min, max, step, val, extra) =>
    '<label class="row"><span>' + label + '</span><input type="range" data-p="' + p + '" data-t="num" min="' + min + '" max="' + max +
    '" step="' + step + '" value="' + val + '"' + (extra || '') + '><output>' + (Math.round(val * 100) / 100) + '</output></label>';
  const clr = (label, p, val, def, chk, bg) =>
    '<label class="row"><span>' + label + '</span>' +
    (chk ? '<input type="checkbox" data-chk="' + p + '" ' + (val ? 'checked' : '') + '>' : '') +
    '<input type="color" data-p="' + p + '" data-t="str"' + (bg ? ' data-bg="1"' : '') + ' value="' + hex(val, def) + '"></label>';
  const common = o =>
    rng(t('opacity'), 'opacity', 0.05, 1, 0.05, o.opacity == null ? 1 : o.opacity) +
    rng(t('rotate'), 'rot', -180, 180, 1, o.rot || 0) +
    '<div class="acts">' +
    '<button data-act="dup">' + t('dup') + '</button><button data-act="front">' + t('front') + '</button>' +
    '<button data-act="back">' + t('back_') + '</button><button class="danger" data-act="del">' + t('del') + '</button></div>';

  function buildPanel() {
    const p = $('#panel'), o = getSel();
    if (!S.doc) return;
    if (!o) { p.innerHTML = bgPanel(); return; }
    if (o.type === 'text') p.innerHTML = textPanel(o);
    else if (o.type === 'shape') p.innerHTML = shapePanel(o);
    else p.innerHTML = imagePanel(o);
  }
  function bgPanel() {
    const bg = S.doc.bg;
    let h = '<h3>' + t('t_bg') + '</h3><p class="hint">' + t('hint') + '</p>';
    /* --- Photo background: sab se pehle, sab se numayan --- */
    h += '<h3>' + t('bg_photo') + '</h3>';
    h += '<button class="wide photo" data-act="bgfile">' + t('bg_upload_photo') + '</button>';
    h += '<div class="bgsamples">' + BG_PHOTOS.map((p, i) =>
      '<button data-bgsample="' + i + '" title="' + nm(p.name) + '"><img src="' + U200(p.id) + '" alt="" loading="lazy"></button>').join('') + '</div>';
    if (bg.type === 'image') {
      h += rng(t('overlay'), 'overlay', 0, 0.8, 0.05, bg.overlay || 0, ' data-bg="1"');
      h += rng(t('bg_blur'), 'blur', 0, 20, 1, bg.blur || 0, ' data-bg="1"');
      h += '<label class="row"><span>' + t('bg_fit') + '</span><select data-p="fit" data-t="str" data-bg="1">' +
        ['cover', 'contain'].map(k => '<option value="' + k + '"' + ((bg.fit || 'cover') === k ? ' selected' : '') + '>' + t('fit_' + k) + '</option>').join('') + '</select></label>';
      h += '<button class="wide" data-act="bgremove">' + t('bg_remove') + '</button>';
    }
    h += '<h3>' + t('bg_type') + '</h3>';
    h += '<label class="row"><span>' + t('bg_type') + '</span><select data-p="type" data-t="str" data-bg="1" data-rebuild="1">' +
      ['solid', 'gradient', 'image'].map(k => '<option value="' + k + '"' + (bg.type === k ? ' selected' : '') + '>' + t(k) + '</option>').join('') + '</select></label>';
    h += clr(t('color1'), 'c1', bg.c1, '#ffffff', false, true);
    if (bg.type === 'gradient') {
      h += clr(t('color2'), 'c2', bg.c2, '#000000', false, true);
      h += rng(t('angle'), 'angle', 0, 360, 5, bg.angle == null ? 180 : bg.angle, ' data-bg="1"');
    }
    h += '<h3>' + t('presets') + '</h3><div class="swatches">' + PRESETS.map((q, i) =>
      '<button data-preset="' + i + '" style="background:' + (q[0] === 'solid' ? q[1] : 'linear-gradient(160deg,' + q[1] + ',' + q[2] + ')') + '"></button>').join('') + '</div>';
    return h;
  }
  function textPanel(o) {
    const group = g => E.FONTS.filter(f => f.group === g).map(f =>
      '<option value="' + f.name + '"' + (o.font === f.name ? ' selected' : '') + '>' + f.label + '</option>').join('');
    return '<h3>' + t('text') + '</h3>' +
      '<textarea data-p="text" data-t="str" dir="auto">' + o.text.replace(/&/g, '&amp;').replace(/</g, '&lt;') + '</textarea>' +
      '<label class="row"><span>' + t('font') + '</span><select data-p="font" data-t="str"><optgroup label="اردو">' + group('ur') +
      '</optgroup><optgroup label="English">' + group('en') + '</optgroup></select></label>' +
      rng(t('size'), 'size', 10, 300, 1, o.size) +
      clr(t('color'), 'color', o.color, '#000000') +
      '<div class="row"><span>' + t('align') + '</span><div class="seg">' + ['left', 'center', 'right'].map(a =>
        '<button data-act="align" data-v="' + a + '" class="' + (o.align === a ? 'on' : '') + '">' + t(a) + '</button>').join('') + '</div></div>' +
      '<div class="row"><span></span><button class="tog ' + (o.bold ? 'on' : '') + '" data-act="tog" data-v="bold"><b>B</b></button>' +
      '<button class="tog ' + (o.italic ? 'on' : '') + '" data-act="tog" data-v="italic"><i>I</i></button>' +
      '<button class="tog ' + (o.shadow ? 'on' : '') + '" data-act="tog" data-v="shadow">' + t('shadow') + '</button></div>' +
      rng(t('lh'), 'lh', 0.8, 3, 0.05, o.lh) +
      rng(t('spacing'), 'spacing', -2, 30, 1, o.spacing || 0) +
      common(o);
  }
  function shapePanel(o) {
    const sh = o.shape, strokeOnly = sh === 'line' || sh === 'divider' || sh === 'frame';
    let h = '<h3>' + t('sh_' + sh) + '</h3>';
    if (!strokeOnly) h += clr(t('fill'), 'fill', o.fill, '#d4af37', true);
    h += clr(strokeOnly ? t('color') : t('stroke'), 'stroke', o.stroke, '#d4af37', !strokeOnly);
    if (sh !== 'star' && sh !== 'crescent' && sh !== 'ellipse' || o.stroke) h += rng(t('strokew'), 'sw', 0, 40, 1, o.sw == null ? 4 : o.sw);
    if (sh === 'rect' || sh === 'frame') h += rng(t('radius'), 'radius', 0, 300, 2, o.radius || 0);
    return h + common(o);
  }
  function imagePanel(o) {
    return '<h3>' + t('t_image') + '</h3>' +
      '<button class="wide" data-act="replace">' + t('img_change') + '</button>' +
      '<label class="row"><span>' + t('mask') + '</span><select data-p="mask" data-t="str">' +
      ['rect', 'round', 'circle', 'arch'].map(m => '<option value="' + m + '"' + (o.mask === m ? ' selected' : '') + '>' + t('m_' + m) + '</option>').join('') + '</select></label>' +
      '<label class="row"><span>' + t('fit') + '</span><select data-p="fit" data-t="str">' +
      ['cover', 'contain'].map(m => '<option value="' + m + '"' + ((o.fit || 'cover') === m ? ' selected' : '') + '>' + t(m) + '</option>').join('') + '</select></label>' +
      clr(t('stroke'), 'stroke', o.stroke, '#ffffff', true) +
      rng(t('strokew'), 'sw', 0, 40, 1, o.sw || 0) +
      common(o);
  }

  const panel = $('#panel');
  panel.addEventListener('input', e => {
    const el = e.target; if (!S.doc) return;
    const o = el.dataset.bg ? S.doc.bg : getSel(); if (!o) return;
    if (el.dataset.chk) {
      const col = el.parentElement.querySelector('input[type=color]');
      o[el.dataset.chk] = el.checked ? col.value : ''; redraw(); return;
    }
    const pr = el.dataset.p; if (!pr) return;
    let v = el.value;
    if (el.dataset.t === 'num') v = parseFloat(v);
    o[pr] = v;
    if (el.type === 'color') {
      const chk = el.parentElement.querySelector('input[type=checkbox]'); if (chk) chk.checked = true;
    }
    const out = el.nextElementSibling; if (out && out.tagName === 'OUTPUT') out.textContent = Math.round(v * 100) / 100;
    if (!el.dataset.bg && o.type === 'text' && (pr === 'font' || pr === 'text')) E.ensureDocFonts(S.doc).then(redraw);
    redraw();
    if (pr === 'text') commitSoon();
  });
  panel.addEventListener('change', e => {
    const el = e.target;
    if (el.dataset.rebuild) buildPanel();
    commit();
  });
  panel.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.bgsample != null) {
      const p = BG_PHOTOS[+b.dataset.bgsample], bg = S.doc.bg;
      bg.type = 'image'; bg.img = E.putImage(U1080(p.id));
      if (!bg.overlay) bg.overlay = 0.45;
      commit(); buildPanel(); redraw(); return;
    }
    if (b.dataset.preset != null) {
      const q = PRESETS[+b.dataset.preset], bg = S.doc.bg;
      bg.type = q[0]; bg.c1 = q[1]; if (q[2]) bg.c2 = q[2]; if (q[0] === 'gradient' && bg.angle == null) bg.angle = 160;
      commit(); buildPanel(); redraw(); return;
    }
    if (b.dataset.act) act(b.dataset.act, b.dataset.v);
  });

  function act(a, v) {
    const o = getSel(), objs = S.doc.objects;
    if (a === 'bgfile') return pickFile('bg');
    if (a === 'bgremove') {
      S.doc.bg.type = 'solid'; S.doc.bg.img = ''; S.doc.bg.overlay = 0; S.doc.bg.blur = 0;
      commit(); buildPanel(); redraw(); return;
    }
    if (a === 'replace') return pickFile('replace');
    if (!o) return;
    const i = objs.indexOf(o);
    if (a === 'align') o.align = v;
    else if (a === 'tog') o[v] = !o[v];
    else if (a === 'dup') {
      const c = JSON.parse(JSON.stringify(o, (k, x) => (k[0] === '_' ? undefined : x)));
      c.id = uid(); c.x += 30; c.y += 30; objs.push(c); S.sel = c.id;
    }
    else if (a === 'del') { objs.splice(i, 1); S.sel = null; }
    else if (a === 'front') { objs.splice(i, 1); objs.push(o); }
    else if (a === 'back') { objs.splice(i, 1); objs.unshift(o); }
    commit(); buildPanel(); redraw();
  }

  /* ---------- toolbar ---------- */
  $('#tText').onclick = addText;
  $('#tImage').onclick = () => pickFile('add');
  $('#tBg').onclick = () => { S.sel = null; buildPanel(); redraw(); $('#panel').scrollTop = 0; };
  $('#tShape').onclick = e => { e.stopPropagation(); $('#shapeMenu').classList.toggle('hidden'); $('#dlMenu').classList.add('hidden'); };
  $('#shapeMenu').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $('#shapeMenu').classList.add('hidden'); addShape(b.dataset.shape);
  });
  $('#btnDl').onclick = e => { e.stopPropagation(); $('#dlMenu').classList.toggle('hidden'); $('#shapeMenu').classList.add('hidden'); };
  document.addEventListener('click', () => { $('#dlMenu').classList.add('hidden'); $('#shapeMenu').classList.add('hidden'); });
  $('#btnUndo').onclick = undo; $('#btnRedo').onclick = redo;
  $('#btnBack').onclick = closeEditor;
  $('#langBtn').onclick = () => setLang(S.lang === 'ur' ? 'en' : 'ur');

  /* ---------- PWA install button ---------- */
  let deferredPrompt = null;
  const installBtn = $('#installBtn');
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  function showInstallBtn() { if (installBtn && !isStandalone) installBtn.classList.remove('hidden'); }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    showInstallBtn();
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    if (installBtn) installBtn.classList.add('hidden');
    toast(t('install_done'));
  });
  if (installBtn) {
    if (isIOS && !isStandalone) showInstallBtn();
    installBtn.onclick = async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        try {
          const choice = await deferredPrompt.userChoice;
          if (choice && choice.outcome === 'accepted') installBtn.classList.add('hidden');
        } catch (e) { /* ignore */ }
        deferredPrompt = null;
      } else if (isIOS) {
        toast(t('install_ios'), 5000);
      } else {
        toast(t('install_menu'), 5000);
      }
    };
  }

  $('#backBtn').onclick = () => { clearSearch(); S.cat = 'all'; renderHome(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
  $('#catSelect').addEventListener('change', e => {
    clearSearch(); S.cat = e.target.value; renderHome(); window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  $('#grid').addEventListener('click', e => {
    const catBtn = e.target.closest('[data-cat]');
    if (catBtn) { clearSearch(); S.cat = catBtn.dataset.cat; renderHome(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const b = e.target.closest('.tcard'); if (b) openEditor(TPL.find(x => x.id === b.dataset.id));
  });

  /* ---------- export ---------- */
  async function renderExport(scale) {
    await E.ensureDocFonts(S.doc);
    const c = document.createElement('canvas'); c.width = E.W * scale; c.height = E.H * scale;
    E.render(c.getContext('2d'), S.doc, { scale, forExport: true });
    return c;
  }
  const toBlob = (c, type, q) => new Promise(r => c.toBlob(r, type, q));
  function save(blob, name) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  }
  const fname = ext => (C.fileSlug || 'card') + '-' + S.tpl.id + '.' + ext;

  async function download(kind) {
    toast(t('working'), 8000);
    try {
      commit();
      if (kind === 'pdf') {
        const c = await renderExport(1.5);
        const jb = await toBlob(c, 'image/jpeg', 0.93);
        const bytes = E.buildPdf(new Uint8Array(await jb.arrayBuffer()), c.width, c.height);
        save(new Blob([bytes], { type: 'application/pdf' }), fname('pdf'));
      } else {
        const c = await renderExport(kind === 'pnghd' ? 2 : 1);
        save(await toBlob(c, 'image/png'), fname('png'));
      }
      toast(t('toast_saved'));
    } catch (e) { console.error(e); toast(t('err')); }
  }
  $('#dlMenu').addEventListener('click', e => {
    const b = e.target.closest('[data-dl]'); if (b) { $('#dlMenu').classList.add('hidden'); download(b.dataset.dl); }
  });

  $('#btnShare').onclick = async () => {
    toast(t('working'), 8000);
    try {
      const c = await renderExport(1), blob = await toBlob(c, 'image/png');
      const file = new File([blob], fname('png'), { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: nm(C.name) }); $('#toast').classList.add('hidden'); }
        catch (err) { if (err && err.name !== 'AbortError') throw err; $('#toast').classList.add('hidden'); }
      } else { save(blob, file.name); toast(t('toast_share'), 4500); }
    } catch (e) { console.error(e); toast(t('err')); }
  };

  window.addEventListener('beforeunload', e => {
    if (S.doc && S.undo.length > 1) { e.preventDefault(); e.returnValue = ''; }
  });

  /* ---------- start ---------- */
  const sr = $('#search');
  if (sr) sr.addEventListener('input', () => { S.q = sr.value; renderHome(); });
  /* ---------- mode: Invitations / Wishing Cards ---------- */
  function setMode(m) {
    if (S.mode === m) return;
    S.mode = m; S.cat = 'all'; clearSearch();
    document.body.classList.toggle('wishing', m === 'wish');
    $$('.modebtn').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
    applyI18n(); renderHome(); window.scrollTo({ top: 0 });
  }
  $$('.modebtn').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  applyI18n(); renderHome();
  window.__app = { S, openEditor, TPL };   // testing ke liye
})();
