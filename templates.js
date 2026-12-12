/* ============================================================
   Templates. Har template ek function hai jo (lang) leta hai
   aur ek "doc" wapas karta hai.
   - Pehle 6 hand-made designs (jaisay thay, waisay hi).
   - Us ke baad GENERATOR: har category ke liye 15-20 designs
     palettes x layouts se bantay hain, kuch photo-background
     wale bhi. Naya template add karna ho to CATPALS mein
     palette ya LAYOUTS mein layout add kar dein.
   ============================================================ */
(function (g) {
  'use strict';
  const E = g.Engine;
  const uid = () => 't' + Math.random().toString(36).slice(2, 9);

  const tx = (text, x, y, w, size, font, color, o) => Object.assign({
    id: uid(), type: 'text', text, x, y, w, size, font, color, align: 'center',
    bold: false, italic: false, lh: 1.3, spacing: 0, opacity: 1, rot: 0, shadow: false, dir: 'auto'
  }, o || {});
  const sh = (shape, x, y, w, h, o) => Object.assign({
    id: uid(), type: 'shape', shape, x, y, w, h, fill: '', stroke: '', sw: 4, radius: 0, opacity: 1, rot: 0
  }, o || {});
  const SH = (shape, w, h, o) => sh(shape, Math.round((1080 - w) / 2), 0, w, h, o);

  /* Cheezein upar se neeche barabar faasle se lagata hai */
  function stack(items, top, bottom) {
    const hs = items.map(i => i[0].type === 'text' ? E.textHeight(i[0]) : i[0].h);
    const sumH = hs.reduce((a, b) => a + b, 0);
    const sumG = items.slice(0, -1).reduce((a, i) => a + i[1], 0) || 1;
    let sc = (bottom - top - sumH) / sumG;
    sc = Math.max(0.3, Math.min(sc, 2.2));
    const used = sumH + sumG * sc;
    let y = top + Math.max(0, (bottom - top - used) / 2);
    return items.map((it, i) => { it[0].y = Math.round(y); y += hs[i] + it[1] * sc; return it[0]; });
  }

  function mk(l) {
    const u = l === 'ur';
    const F = { script: u ? 'Noto Nastaliq Urdu' : 'Great Vibes', body: u ? 'Noto Nastaliq Urdu' : 'Cormorant Garamond', cap: u ? 'Amiri' : 'Cinzel' };
    const LH = { script: u ? 1.9 : 1.2, body: u ? 1.9 : 1.4, cap: u ? 1.8 : 1.3 };
    const T = (text, size, k, color, o) =>
      tx(text, 90, 0, 900, Array.isArray(size) ? size[u ? 0 : 1] : size, F[k], color, Object.assign({ lh: LH[k] }, o || {}));
    return { u, T, F };
  }

  const ST = {
    ur: {
      bism: 'بسم اللہ الرحمن الرحیم', and: '  اور  ', n1: 'حمزہ', n2: 'آمنہ',
      date: 'بروز جمعہ، 12 مارچ 2027', time: 'وقت: شام 7 بجے', venue: 'مقام: گرینڈ ہال، لاہور',
      host: 'منجانب: چوہدری محمد اسلم اینڈ فیملی', rsvp: 'رابطہ: 0300-0000000',
      foot: 'آپ کی آمد ہماری خوشیوں میں اضافہ کرے گی',
      wto: 'عائشہ', wfrom: 'منجانب: حمزہ اور خاندان', wfoot: 'محبت اور نیک تمناؤں کے ساتھ'
    },
    en: {
      bism: 'In the name of Allah, the Most Gracious, the Most Merciful', and: ' & ', n1: 'Hamza', n2: 'Amna',
      date: 'Friday, 12 March 2027', time: 'Time: 7:00 PM', venue: 'Venue: Grand Hall, Lahore',
      host: 'Hosted by: Ch. Muhammad Aslam & Family', rsvp: 'RSVP: 0300-0000000',
      foot: 'Your presence will make our joy complete',
      wto: 'Ayesha', wfrom: 'With love, Hamza & Family', wfoot: 'With love and best wishes'
    }
  };
  const TAG = {
    mehndi: { ur: 'دعوتِ مہندی', en: 'Mehndi Night' },
    barat: { ur: 'دعوتِ بارات', en: 'Barat' },
    walima: { ur: 'دعوتِ ولیمہ', en: 'Walima' },
    nikah: { ur: 'نکاح کی تقریب', en: 'Nikah Ceremony' },
    engagement: { ur: 'منگنی کی تقریب', en: 'Engagement' },
    birthday: { ur: 'سالگرہ مبارک', en: 'Happy Birthday' },
    complete: { ur: 'تینوں تقریبات', en: 'Three Celebrations' },
    royal: { ur: 'شادی کی دعوت', en: 'Wedding Invitation' },
    mayoun: { ur: 'مایوں اور ڈھولکی', en: 'Mayoun & Dholki' },
    sangeet: { ur: 'سنگیت کی رات', en: 'Sangeet Night' },
    aqeeqa: { ur: 'عقیقہ کی تقریب', en: 'Aqeeqa Ceremony' },
    anniversary: { ur: 'شادی کی سالگرہ', en: 'Wedding Anniversary' },
    housewarming: { ur: 'نئے گھر کی دعا', en: 'Housewarming Dua' },
    w_eid: { ur: 'عید مبارک', en: 'Eid Mubarak' },
    w_ramadan: { ur: 'رمضان مبارک', en: 'Ramadan Mubarak' },
    w_birthday: { ur: 'سالگرہ مبارک', en: 'Happy Birthday' },
    w_congrats: { ur: 'مبارک ہو', en: 'Congratulations' },
    w_thanks: { ur: 'شکریہ', en: 'Thank You' },
    w_getwell: { ur: 'جلد صحت یاب ہوں', en: 'Get Well Soon' },
    w_photo: { ur: 'نیک تمنائیں', en: 'Best Wishes' }
  };
  const INV = {
    mehndi: { ur: 'آپ کو مہندی کی خوبصورت تقریب میں شرکت کی دلی دعوت دی جاتی ہے', en: 'You are warmly invited to join us for the Mehndi celebration of' },
    barat: { ur: 'آپ سے گزارش ہے کہ بارات کی تقریب میں شرکت فرما کر ہماری خوشیوں میں اضافہ کریں', en: 'Together with their families, request the pleasure of your company at the Barat of' },
    walima: { ur: 'آپ کو ولیمہ کی دعوت میں شرکت کی دلی دعوت دی جاتی ہے', en: 'You are cordially invited to the Walima reception of' },
    nikah: { ur: 'آپ کو نکاح کی مبارک تقریب میں شرکت کی دعوت دی جاتی ہے', en: 'You are invited to witness the blessed Nikah of' },
    engagement: { ur: 'آپ کو منگنی کی خوشی میں شریک ہونے کی دعوت دی جاتی ہے', en: 'Join us as we celebrate the engagement of' },
    birthday: { ur: 'آپ کو میری سالگرہ کی تقریب میں شرکت کی دعوت دی جاتی ہے', en: "You're invited to celebrate the birthday of" },
    complete: { ur: 'مہندی، بارات اور ولیمہ — تینوں خوشیاں، ایک دعوت', en: 'Mehndi, Barat & Walima — three celebrations, one invitation' },
    royal: { ur: 'مہندی، بارات اور ولیمہ — تینوں خوشیاں، ایک دعوت', en: 'Mehndi, Barat & Walima — three celebrations, one invitation' },
    mayoun: { ur: 'آپ کو مایوں اور ڈھولکی کی رنگا رنگ تقریب میں شرکت کی دعوت دی جاتی ہے', en: 'You are invited to the colourful Mayoun & Dholki celebration of' },
    sangeet: { ur: 'آپ کو سنگیت کی موسیقی بھری رات میں شرکت کی دعوت دی جاتی ہے', en: 'Join us for a musical Sangeet night celebrating' },
    aqeeqa: { ur: 'آپ کو عقیقہ کی مبارک تقریب میں شرکت کی دعوت دی جاتی ہے', en: 'You are invited to the blessed Aqeeqa ceremony of' },
    anniversary: { ur: 'آپ کو شادی کی سالگرہ کی خوشی میں شریک ہونے کی دعوت دی جاتی ہے', en: 'Join us as we celebrate the wedding anniversary of' },
    housewarming: { ur: 'آپ کو ہمارے نئے گھر کی دعا میں شرکت کی دعوت دی جاتی ہے', en: 'Join us for a housewarming dua at the new home of' },
    w_eid: { ur: 'اللہ کرے یہ عید آپ کے لیے خوشیوں، برکتوں اور کامیابیوں کا پیغام لائے', en: 'May this Eid bring you joy, blessings and endless happiness' },
    w_ramadan: { ur: 'اللہ کرے یہ رمضان آپ کے لیے رحمتوں، برکتوں اور مغفرت کا مہینہ ہو', en: 'May this Ramadan bring you mercy, blessings and forgiveness' },
    w_birthday: { ur: 'اللہ کرے آپ کی زندگی کا ہر دن اسی طرح روشن اور خوشگوار ہو', en: 'May every day of your life shine as bright and beautiful as this one' },
    w_congrats: { ur: 'آپ کی کامیابی پر دل کی گہرائیوں سے مبارکباد — اللہ مزید کامیابیاں عطا فرمائے', en: 'Heartfelt congratulations on your success — may many more follow' },
    w_thanks: { ur: 'آپ کی محبت اور ساتھ کا دل سے شکریہ — آپ کی موجودگی ہی سب سے بڑا تحفہ ہے', en: 'Thank you from the bottom of my heart — your presence is the greatest gift' },
    w_getwell: { ur: 'اللہ آپ کو جلد مکمل صحت عطا فرمائے — ہماری دعائیں آپ کے ساتھ ہیں', en: 'Wishing you a speedy and full recovery — our prayers are with you' },
    w_photo: { ur: 'آپ کی تصویر کے ساتھ، دل سے نیک تمنائیں — یہ دن آپ کے لیے یادگار ہو', en: 'With your photo and all our love — wishing you a day as wonderful as you are' }
  };

  /* ---------- 1. Mehndi ---------- */
  function mehndi(l) {
    const s = ST[l], { u, T } = mk(l);
    const gold = '#f6c453', cream = '#fff6dd', orange = '#ff9f43';
    const dec = [sh('frame', 36, 36, 1008, 1368, { stroke: gold, sw: 6 })];
    [[84, 84], [940, 84], [84, 1300], [940, 1300]].forEach(p => {
      dec.push(sh('ellipse', p[0], p[1], 56, 56, { fill: orange }));
      dec.push(sh('ellipse', p[0] + 16, p[1] + 16, 24, 24, { fill: cream }));
    });
    const body = stack([
      [SH('star', 84, 84, { fill: gold }), 16],
      [T(s.bism, [38, 26], 'cap', gold), 14],
      [T(TAG.mehndi[l], [92, 130], 'script', '#ffffff'), 6],
      [SH('divider', 520, 30, { stroke: gold, sw: 3 }), 14],
      [T(INV.mehndi[l], [30, 32], 'body', cream, { x: 140, w: 800 }), 18],
      [T(s.n1 + s.and + s.n2, [84, 112], 'script', gold), 22],
      [SH('divider', 320, 30, { stroke: gold, sw: 3 }), 14],
      [T(s.date, [38, 44], 'cap', cream), 4],
      [T(s.time, [34, 38], 'cap', cream), 4],
      [T(s.venue, [32, 34], 'body', cream), 14],
      [T(s.rsvp, [28, 30], 'body', gold), 4],
      [T(s.foot, [26, 28], 'body', cream, { opacity: 0.85 }), 0]
    ], 100, 1340);
    return { bg: { type: 'gradient', c1: '#0e6b45', c2: '#06402a', angle: 180, overlay: 0 }, objects: dec.concat(body) };
  }

  /* ---------- 2. Barat ---------- */
  function barat(l) {
    const s = ST[l], { u, T } = mk(l);
    const gold = '#e0b84f', cream = '#fbeed2';
    const dec = [
      sh('frame', 30, 30, 1020, 1380, { stroke: gold, sw: 8, gap: 14 }),
      sh('frame', 76, 76, 928, 1288, { stroke: gold, sw: 2, gap: 8 })
    ];
    const body = stack([
      [SH('crescent', 100, 100, { fill: gold, rot: -25 }), 14],
      [T(s.bism, [38, 26], 'cap', gold), 14],
      [T(TAG.barat[l], [96, 130], 'script', gold), 6],
      [SH('divider', 560, 30, { stroke: gold, sw: 3 }), 14],
      [T(INV.barat[l], [30, 30], 'body', cream, { x: 150, w: 780 }), 18],
      [T(s.n1 + s.and + s.n2, [84, 112], 'script', '#ffffff'), 12],
      [T(s.host, [28, 28], 'body', gold), 16],
      [SH('divider', 320, 30, { stroke: gold, sw: 3 }), 14],
      [T(s.date, [38, 44], 'cap', cream), 4],
      [T(s.time, [34, 38], 'cap', cream), 4],
      [T(s.venue, [32, 34], 'body', cream), 14],
      [T(s.rsvp, [28, 30], 'body', gold), 0]
    ], 110, 1330);
    return { bg: { type: 'gradient', c1: '#6b1022', c2: '#3a0812', angle: 160, overlay: 0 }, objects: dec.concat(body) };
  }

  /* ---------- 3. Walima ---------- */
  function walima(l) {
    const s = ST[l], { u, T } = mk(l);
    const sage = '#6f8f72', rose = '#b76e79', ink = '#4a3b3b';
    const dec = [
      sh('arch', 120, 70, 840, 1300, { stroke: rose, sw: 5 }),
      sh('arch', 146, 96, 788, 1248, { stroke: sage, sw: 2 })
    ];
    const o = { x: 230, w: 620 };
    const body = stack([
      [T(s.bism, [34, 24], 'cap', sage, o), 14],
      [T(TAG.walima[l], [92, 120], 'script', rose, o), 6],
      [SH('divider', 440, 30, { stroke: sage, sw: 3 }), 14],
      [T(INV.walima[l], [28, 30], 'body', ink, o), 16],
      [T(s.n1 + s.and + s.n2, [74, 100], 'script', sage, o), 12],
      [T(s.host, [26, 26], 'body', ink, o), 16],
      [SH('divider', 300, 30, { stroke: rose, sw: 3 }), 14],
      [T(s.date, [34, 40], 'cap', ink, o), 4],
      [T(s.time, [30, 34], 'cap', ink, o), 4],
      [T(s.venue, [28, 30], 'body', ink, o), 14],
      [T(s.rsvp, [26, 28], 'body', rose, o), 0]
    ], 330, 1290);
    return { bg: { type: 'solid', c1: '#fbf6ee', c2: '#ffffff', angle: 180, overlay: 0 }, objects: dec.concat(body) };
  }

  /* ---------- 4. Nikah ---------- */
  function nikah(l) {
    const s = ST[l], { u, T } = mk(l);
    const gold = '#d9b45a', cream = '#f3ecd8';
    const dec = [sh('frame', 44, 44, 992, 1352, { stroke: gold, sw: 3, gap: 12 })];
    [[150, 170, 22], [920, 250, 30], [210, 360, 16], [860, 130, 14], [130, 1220, 26], [930, 1180, 18]].forEach(p => {
      dec.push(sh('star', p[0], p[1], p[2], p[2], { fill: gold, opacity: 0.8 }));
    });
    const body = stack([
      [SH('crescent', 190, 190, { fill: gold, rot: -20 }), 10],
      [T(s.bism, [38, 26], 'cap', gold), 14],
      [T(TAG.nikah[l], [90, 124], 'script', '#ffffff'), 6],
      [SH('divider', 520, 30, { stroke: gold, sw: 3 }), 14],
      [T(INV.nikah[l], [30, 30], 'body', cream, { x: 140, w: 800 }), 18],
      [T(s.n1 + s.and + s.n2, [84, 112], 'script', gold), 12],
      [T(s.host, [28, 28], 'body', cream), 16],
      [T(s.date, [38, 44], 'cap', cream), 4],
      [T(s.time, [34, 38], 'cap', cream), 4],
      [T(s.venue, [32, 34], 'body', cream), 14],
      [T(s.rsvp, [28, 30], 'body', gold), 0]
    ], 100, 1340);
    return { bg: { type: 'gradient', c1: '#0b3d46', c2: '#06262c', angle: 180, overlay: 0 }, objects: dec.concat(body) };
  }

  /* ---------- 5. Engagement ---------- */
  function engagement(l) {
    const s = ST[l], { u, T } = mk(l);
    const blush = '#f4c7c3', gold = '#e6c36a';
    const dec = [
      sh('ellipse', 400, 130, 170, 170, { stroke: gold, sw: 10 }),
      sh('ellipse', 510, 130, 170, 170, { stroke: blush, sw: 10 }),
      sh('star', 524, 60, 32, 32, { fill: gold })
    ];
    const body = stack([
      [T(s.bism, [34, 24], 'cap', blush), 14],
      [T(TAG.engagement[l], [90, 124], 'script', '#ffffff'), 6],
      [SH('divider', 480, 30, { stroke: blush, sw: 3 }), 14],
      [T(INV.engagement[l], [30, 30], 'body', '#e9edf5', { x: 140, w: 800 }), 18],
      [T(s.n1 + s.and + s.n2, [84, 112], 'script', blush), 22],
      [SH('divider', 300, 30, { stroke: gold, sw: 3 }), 14],
      [T(s.date, [38, 44], 'cap', '#ffffff'), 4],
      [T(s.time, [34, 38], 'cap', '#ffffff'), 4],
      [T(s.venue, [32, 34], 'body', '#e9edf5'), 14],
      [T(s.rsvp, [28, 30], 'body', gold), 4],
      [T(s.foot, [26, 28], 'body', '#e9edf5', { opacity: 0.85 }), 0]
    ], 330, 1370);
    return { bg: { type: 'gradient', c1: '#16213e', c2: '#0f3460', angle: 170, overlay: 0 }, objects: dec.concat(body) };
  }

  /* ---------- 6. Birthday ---------- */
  function birthday(l) {
    const s = ST[l], { u, T, F } = mk(l);
    const yellow = '#ffd93d', white = '#ffffff';
    const dec = [];
    const cols = ['#ffd93d', '#4dd0e1', '#ff8a65', '#ffffff', '#b2ff59'];
    [[70, 90, 50], [930, 70, 64], [140, 330, 30], [900, 380, 38], [60, 700, 44], [960, 760, 34],
     [110, 1100, 58], [920, 1150, 46], [220, 1300, 30], [820, 1320, 40], [500, 60, 24], [40, 480, 26], [1000, 540, 28]]
      .forEach((p, i) => dec.push(sh('ellipse', p[0], p[1], p[2], p[2], { fill: cols[i % cols.length], opacity: 0.85 })));
    dec.push(sh('ellipse', 390, 120, 300, 300, { fill: yellow }));
    dec.push(tx('5', 390, 160, 300, 190, 'Montserrat', '#6a11cb', { bold: true, lh: 1.2 }));
    const body = stack([
      [T(TAG.birthday[l], [92, 130], 'script', yellow), 6],
      [T(u ? 'عائشہ' : 'Ayesha', [96, 120], 'script', white), 14],
      [T(INV.birthday[l], [30, 32], 'body', white, { x: 140, w: 800 }), 18],
      [T(s.date, [38, 44], 'cap', white), 4],
      [T(s.time, [34, 38], 'cap', white), 4],
      [T(s.venue, [32, 34], 'body', white), 14],
      [T(s.rsvp, [28, 30], 'body', yellow), 0]
    ], 470, 1330);
    return { bg: { type: 'gradient', c1: '#6a11cb', c2: '#ff2e93', angle: 160, overlay: 0 }, objects: dec.concat(body) };
  }

  /* ---------- Blank ---------- */
  function blank(l) {
    const u = l === 'ur';
    return {
      bg: { type: 'solid', c1: '#fbf6ee', c2: '#ffffff', angle: 180, overlay: 0 },
      objects: [
        sh('frame', 40, 40, 1000, 1360, { stroke: '#b08d3c', sw: 5 }),
        tx(u ? 'یہاں اپنا متن لکھیں' : 'Write your text here', 140, 620, 800, u ? 70 : 90,
          u ? 'Noto Nastaliq Urdu' : 'Great Vibes', '#4a3b3b', { lh: u ? 1.9 : 1.3 })
      ]
    };
  }

  /* ============================================================
     GENERATOR — palettes x layouts = har category mein
     15-20 mukhtalif designs. Photo wale variants mein
     background mein asli tasveer hoti hai (overlay ke saath
     taake likhai saaf parhi jaye).
     ============================================================ */
  const U = id => 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=1080&q=80';
  const PHOTO = {
    poppy: U('photo-1490750967868-88aa4486c946'),
    couple: U('photo-1519741497674-611481863552'),
    aisle: U('photo-1469371670807-013ccf25f16a'),
    rose: U('photo-1518895949257-7621c3c786d7'),
    heart: U('photo-1526047932273-341f2a7631f9'),
    hands: U('photo-1520854221256-17451cc331bf'),
    table: U('photo-1519225421980-715cb0215aed')
  };
  const PALS = {
    emerald:  { n: { ur: 'زمرد سبز', en: 'Emerald' },       type: 'gradient', c1: '#0e6b45', c2: '#06402a', angle: 180, title: '#f6c453', body: '#fff6dd', accent: '#f6c453' },
    maroon:   { n: { ur: 'شاہی میرون', en: 'Royal Maroon' }, type: 'gradient', c1: '#6b1022', c2: '#3a0812', angle: 160, title: '#e0b84f', body: '#fbeed2', accent: '#e0b84f' },
    ivoryRose:{ n: { ur: 'عاجی گلابی', en: 'Ivory Rose' },   type: 'solid',    c1: '#fbf6ee', c2: '#ffffff', angle: 180, title: '#b76e79', body: '#4a3b3b', accent: '#b76e79' },
    midnight: { n: { ur: 'آدھی رات نیلا', en: 'Midnight Teal' }, type: 'gradient', c1: '#0b3d46', c2: '#06262c', angle: 180, title: '#d9b45a', body: '#f3ecd8', accent: '#d9b45a' },
    navyBlush:{ n: { ur: 'نیلا و گلابی', en: 'Navy Blush' },  type: 'gradient', c1: '#16213e', c2: '#0f3460', angle: 170, title: '#f4c7c3', body: '#e9edf5', accent: '#e6c36a' },
    purple:   { n: { ur: 'جامنی', en: 'Royal Purple' },      type: 'gradient', c1: '#6a11cb', c2: '#ff2e93', angle: 160, title: '#ffd93d', body: '#ffffff', accent: '#ffd93d' },
    henna:    { n: { ur: 'مہندی نارنجی', en: 'Henna Orange' }, type: 'gradient', c1: '#b45309', c2: '#7c2d12', angle: 170, title: '#fde68a', body: '#fff7ed', accent: '#fbbf24' },
    mint:     { n: { ur: 'پودینہ', en: 'Mint Fresh' },       type: 'solid',    c1: '#e8f5e9', c2: '#ffffff', angle: 180, title: '#0f5c4a', body: '#1d2b26', accent: '#b45309' },
    charcoal: { n: { ur: 'کوئلہ سنہری', en: 'Charcoal Gold' }, type: 'gradient', c1: '#1f2937', c2: '#111827', angle: 170, title: '#d4af37', body: '#f3f4f6', accent: '#d4af37' },
    plum:     { n: { ur: 'آلو بخارا', en: 'Plum Royale' },    type: 'gradient', c1: '#4c1d95', c2: '#2e1065', angle: 160, title: '#f0abfc', body: '#faf5ff', accent: '#d8b4fe' },
    teal:     { n: { ur: 'فیروزی', en: 'Teal Gold' },        type: 'gradient', c1: '#0f766e', c2: '#134e4a', angle: 180, title: '#fcd34d', body: '#ecfdf5', accent: '#fcd34d' },
    peach:    { n: { ur: 'آڑو', en: 'Peach Cream' },        type: 'solid',    c1: '#fff1e6', c2: '#ffffff', angle: 180, title: '#c2410c', body: '#431407', accent: '#b45309' },
    roseGold: { n: { ur: 'گلابی سنہری', en: 'Rose Gold' },    type: 'gradient', c1: '#9d174d', c2: '#500724', angle: 165, title: '#fbcfe8', body: '#fff1f2', accent: '#f9a8d4' },
    sage:     { n: { ur: 'مریمئ سبز', en: 'Sage Garden' },    type: 'solid',    c1: '#eef2e6', c2: '#ffffff', angle: 180, title: '#4d7c0f', body: '#1a2e05', accent: '#b45309' },
  };
  const LAYOUTS = [
    { id: 'frame',   n: { ur: 'فریم', en: 'Frame' } },
    { id: 'arch',    n: { ur: 'محراب', en: 'Arch' } },
    { id: 'minimal', n: { ur: 'سادہ', en: 'Minimal' } },
    { id: 'corners', n: { ur: 'کونے', en: 'Corners' } },
    { id: 'royal',   n: { ur: 'شاہی', en: 'Royal' } },
    { id: 'band',    n: { ur: 'پٹی', en: 'Band' } }
  ];
  const CATPALS = {
    mehndi: ['emerald', 'henna', 'mint', 'teal', 'sage', 'charcoal'],
    barat: ['maroon', 'charcoal', 'plum', 'roseGold', 'purple', 'henna'],
    walima: ['ivoryRose', 'peach', 'mint', 'sage', 'plum', 'teal'],
    nikah: ['midnight', 'teal', 'charcoal', 'navyBlush', 'plum', 'emerald'],
    engagement: ['navyBlush', 'roseGold', 'purple', 'peach', 'plum', 'ivoryRose'],
    birthday: ['purple', 'peach', 'navyBlush', 'roseGold', 'mint', 'henna'],
    complete: ['emerald', 'maroon', 'ivoryRose', 'midnight', 'charcoal', 'plum'],
    mayoun: ['henna', 'peach', 'mint', 'emerald', 'teal', 'roseGold'],
    sangeet: ['purple', 'plum', 'charcoal', 'navyBlush', 'roseGold', 'maroon'],
    aqeeqa: ['mint', 'peach', 'ivoryRose', 'sage', 'teal', 'navyBlush'],
    anniversary: ['charcoal', 'ivoryRose', 'maroon', 'plum', 'roseGold', 'midnight'],
    housewarming: ['teal', 'sage', 'peach', 'ivoryRose', 'emerald', 'charcoal'],
    w_eid: ['plum', 'midnight', 'charcoal', 'navyBlush', 'teal', 'emerald'],
    w_ramadan: ['midnight', 'plum', 'charcoal', 'maroon', 'teal', 'navyBlush'],
    w_birthday: ['plum', 'peach', 'henna', 'mint', 'navyBlush', 'charcoal'],
    w_congrats: ['charcoal', 'emerald', 'navyBlush', 'plum', 'teal', 'ivoryRose'],
    w_thanks: ['peach', 'sage', 'ivoryRose', 'mint', 'teal', 'navyBlush'],
    w_getwell: ['mint', 'sage', 'peach', 'ivoryRose', 'teal', 'navyBlush'],
    w_photo: ['plum', 'peach', 'mint', 'navyBlush', 'charcoal', 'teal']
  };
  const CATPHOTO = {
    mehndi: PHOTO.poppy, barat: PHOTO.couple, walima: PHOTO.aisle, nikah: PHOTO.rose,
    engagement: PHOTO.heart, birthday: PHOTO.table, complete: PHOTO.aisle, mayoun: PHOTO.poppy,
    sangeet: PHOTO.couple, aqeeqa: PHOTO.rose, anniversary: PHOTO.hands, housewarming: PHOTO.table,
    w_eid: PHOTO.rose, w_ramadan: PHOTO.hands, w_birthday: PHOTO.table, w_congrats: PHOTO.heart,
    w_thanks: PHOTO.poppy, w_getwell: PHOTO.rose
  };
  /* Complete (3-in-1) card ki teeno taqreebat */
  const CEV = {
    ur: [
      { t: 'مہندی', d: 'بروز جمعہ، 12 مارچ 2027 • شام 7 بجے' },
      { t: 'بارات', d: 'بروز ہفتہ، 13 مارچ 2027 • دوپہر 12 بجے' },
      { t: 'ولیمہ', d: 'بروز اتوار، 14 مارچ 2027 • شام 7 بجے' }
    ],
    en: [
      { t: 'Mehndi', d: 'Friday, 12 March 2027 • 7:00 PM' },
      { t: 'Barat', d: 'Saturday, 13 March 2027 • 12:00 PM' },
      { t: 'Walima', d: 'Sunday, 14 March 2027 • 7:00 PM' }
    ]
  };

  function decorFor(layout, accent, body) {
    if (layout === 'arch') return {
      dec: [sh('arch', 120, 70, 840, 1300, { stroke: accent, sw: 5 }),
            sh('arch', 146, 96, 788, 1248, { stroke: body, sw: 2, opacity: 0.6 })],
      box: { x: 180, w: 720 }, top: 340, bottom: 1340
    };
    if (layout === 'minimal') return {
      dec: [sh('star', 498, 56, 84, 84, { fill: accent }),
            sh('line', 290, 180, 500, 8, { stroke: accent, sw: 3 })],
      box: { x: 140, w: 800 }, top: 210, bottom: 1350
    };
    if (layout === 'corners') {
      const dec = [sh('frame', 36, 36, 1008, 1368, { stroke: accent, sw: 6 })];
      [[84, 84], [940, 84], [84, 1300], [940, 1300]].forEach(p => {
        dec.push(sh('ellipse', p[0], p[1], 56, 56, { fill: accent }));
        dec.push(sh('ellipse', p[0] + 16, p[1] + 16, 24, 24, { fill: body }));
      });
      return { dec, box: { x: 140, w: 800 }, top: 110, bottom: 1340 };
    }
    if (layout === 'royal') return {
      dec: [sh('frame', 30, 30, 1020, 1380, { stroke: accent, sw: 8, gap: 14 }),
            sh('frame', 76, 76, 928, 1288, { stroke: accent, sw: 2, gap: 8 }),
            SH('crescent', 96, 96, { fill: accent, rot: -25 })],
      box: { x: 140, w: 800 }, top: 190, bottom: 1330
    };
    if (layout === 'band') return {
      dec: [sh('rect', 0, 0, 1080, 110, { fill: accent }),
            sh('rect', 0, 1330, 1080, 110, { fill: accent }),
            sh('star', 498, 126, 84, 84, { fill: accent })],
      box: { x: 140, w: 800 }, top: 240, bottom: 1300
    };
    return {
      dec: [sh('frame', 30, 30, 1020, 1380, { stroke: accent, sw: 8, gap: 14 }),
            sh('frame', 76, 76, 928, 1288, { stroke: accent, sw: 2, gap: 8 })],
      box: { x: 140, w: 800 }, top: 110, bottom: 1330
    };
  }

  /* Premium decor: sab se bahar aik aur sunahri frame + chamakte sitare */
  function premiumDec(accent) {
    const dec = [sh('frame', 16, 16, 1048, 1408, { stroke: accent, sw: 3, gap: 10 })];
    [[66, 66], [1014, 66], [66, 1374], [1014, 1374]].forEach(p => {
      dec.push(sh('star', p[0] - 14, p[1] - 14, 28, 28, { fill: accent }));
    });
    return dec;
  }

  function generic(cat, pal, layoutId, photoUrl, isPremium) {
    return function (l) {
      const s = ST[l], { u, T } = mk(l);
      const isPhoto = !!photoUrl;
      const title = isPhoto ? '#ffe9a8' : pal.title;
      const body = isPhoto ? '#ffffff' : pal.body;
      const accent = isPhoto ? '#f6c453' : pal.accent;
      const bg = isPhoto
        ? { type: 'image', img: E.putImage(photoUrl), c1: '#222222', c2: '#000000', angle: 180, overlay: 0.55, blur: 2, fit: 'cover' }
        : { type: pal.type, c1: pal.c1, c2: pal.c2, angle: pal.angle || 180, overlay: 0 };
      const L = decorFor(layoutId, accent, body);
      const dec = isPremium ? premiumDec(accent).concat(L.dec) : L.dec;
      const box = L.box;
      /* Premium mein title bara hota hai — lekin mehrab layout tang hai,
         wahan normal size hi rakhein taake likhai card se bahar na jaye */
      const big = isPremium && layoutId !== 'arch';
      const tagSize = big ? [96, 132] : [90, 126];
      const nameSize = big ? [88, 116] : [82, 110];
      let items;
      if (cat === 'complete') {
        const ev = CEV[l];
        items = [
          [T(s.bism, [36, 24], 'cap', title, box), 12],
          [T(TAG.complete[l], big ? [90, 124] : [84, 118], 'script', title, box), 4],
          [T(INV.complete[l], [28, 30], 'body', body, box), 10],
          [T(s.n1 + s.and + s.n2, big ? [84, 110] : [78, 104], 'script', title, box), 10],
          [SH('divider', 420, 30, { stroke: accent, sw: 3 }), 10]
        ];
        ev.forEach((e, i) => {
          items.push([T(e.t, [40, 44], 'cap', accent, box), 2]);
          items.push([T(e.d, [30, 32], 'body', body, box), i < 2 ? 10 : 8]);
        });
        items.push([SH('divider', 320, 30, { stroke: accent, sw: 3 }), 10]);
        items.push([T(s.venue, [30, 32], 'body', body, box), 4]);
        items.push([T(s.host, [26, 28], 'body', body, box), 4]);
        items.push([T(s.rsvp, [26, 28], 'body', accent, box), 0]);
      } else {
        const names = cat === 'birthday' ? (u ? 'عائشہ' : 'Ayesha')
          : cat === 'aqeeqa' ? (u ? 'ایان' : 'Ayaan')
          : s.n1 + s.and + s.n2;
        items = [];
        if (cat !== 'birthday') items.push([T(s.bism, [38, 26], 'cap', title, box), 14]);
        items.push([T(TAG[cat][l], tagSize, 'script', title, box), 6]);
        items.push([SH('divider', 500, 30, { stroke: accent, sw: 3 }), 14]);
        items.push([T(INV[cat][l], [30, 32], 'body', body, box), 16]);
        items.push([T(names, nameSize, 'script', title, box), 10]);
        if (cat === 'aqeeqa') items.push([T(u ? 'ولد حمزہ اور آمنہ' : 'Son of Hamza & Amna', [28, 30], 'body', body, box), 10]);
        items.push([T(s.host, [26, 28], 'body', body, box), 12]);
        items.push([SH('divider', 320, 30, { stroke: accent, sw: 3 }), 12]);
        items.push([T(s.date, [36, 42], 'cap', body, box), 4]);
        items.push([T(s.time, [32, 36], 'cap', body, box), 4]);
        items.push([T(s.venue, [30, 32], 'body', body, box), 12]);
        items.push([T(s.rsvp, [26, 30], 'body', accent, box), 4]);
        /* Mehrab layout tang hota hai — aakhri "foot" line wahan chhor dete hain */
        if (layoutId !== 'arch') items.push([T(s.foot, [24, 26], 'body', body, Object.assign({}, box, { opacity: 0.85 })), 0]);
      }
      const bodyObjs = stack(items, L.top, L.bottom);
      return { bg, objects: dec.concat(bodyObjs) };
    };
  }

  /* Wishing cards: sirf مبارکباد — naam/tareekh/muqam nahi, bas
     greeting, paigham, wusool-kananda ka naam aur bhejne wala */
  function genericWish(cat, pal, layoutId, photoUrl, isPremium) {
    return function (l) {
      const s = ST[l], { u, T } = mk(l);
      const isPhoto = !!photoUrl;
      const title = isPhoto ? '#ffe9a8' : pal.title;
      const body = isPhoto ? '#ffffff' : pal.body;
      const accent = isPhoto ? '#f6c453' : pal.accent;
      const bg = isPhoto
        ? { type: 'image', img: E.putImage(photoUrl), c1: '#222222', c2: '#000000', angle: 180, overlay: 0.55, blur: 2, fit: 'cover' }
        : { type: pal.type, c1: pal.c1, c2: pal.c2, angle: pal.angle || 180, overlay: 0 };
      const L = decorFor(layoutId, accent, body);
      const dec = isPremium ? premiumDec(accent).concat(L.dec) : L.dec;
      const box = L.box;
      const big = isPremium && layoutId !== 'arch';
      const tagSize = big ? [96, 132] : [90, 126];
      const nameSize = big ? [88, 116] : [82, 110];
      const items = [];
      if (cat === 'w_eid' || cat === 'w_ramadan') items.push([T(s.bism, [38, 26], 'cap', title, box), 14]);
      items.push([T(TAG[cat][l], tagSize, 'script', title, box), 6]);
      items.push([SH('divider', 500, 30, { stroke: accent, sw: 3 }), 14]);
      items.push([T(INV[cat][l], [30, 32], 'body', body, box), 16]);
      items.push([T(s.wto, nameSize, 'script', title, box), 10]);
      items.push([T(s.wfrom, [26, 28], 'body', body, box), 12]);
      items.push([SH('divider', 320, 30, { stroke: accent, sw: 3 }), 12]);
      if (layoutId !== 'arch') items.push([T(s.wfoot, [24, 26], 'body', body, Object.assign({}, box, { opacity: 0.85 })), 0]);
      const bodyObjs = stack(items, L.top, L.bottom);
      return { bg, objects: dec.concat(bodyObjs) };
    };
  }

  function genCat(cat, count) {
    const pals = CATPALS[cat].map(k => PALS[k]);
    const out = [];
    let n = 0;
    for (let pi = 0; pi < pals.length && n < count; pi++) {
      for (let li = 0; li < 3 && n < count; li++) {
        const layout = LAYOUTS[(pi + li) % LAYOUTS.length];
        const photo = (n % 6 === 5) ? CATPHOTO[cat] : null;
        const pal = pals[pi];
        out.push({
          id: cat + '-v' + String(n + 2).padStart(2, '0'),
          cat,
          name: {
            ur: TAG[cat].ur + ' — ' + pal.n.ur + ' · ' + layout.n.ur + (photo ? ' · تصویر' : ''),
            en: TAG[cat].en + ' — ' + pal.n.en + ' · ' + layout.n.en + (photo ? ' · Photo' : '')
          },
          build: generic(cat, pal, layout.id, photo)
        });
        n++;
      }
    }
    return out;
  }

  /* Premium: har category ke 3 khaas designs — bara title, double
     sunahri frame, chamakte sitare; teesra photo-background wala. */
  function genPremium(cat) {
    const pals = CATPALS[cat].slice(0, 3).map(k => PALS[k]);
    const layouts = ['royal', 'frame', 'arch'];
    return pals.map((pal, i) => {
      const layout = LAYOUTS.find(l => l.id === layouts[i]);
      const photo = i === 2 ? CATPHOTO[cat] : null;
      return {
        id: cat + '-p0' + (i + 1),
        cat, premium: true, badge: '★ Premium',
        name: {
          ur: TAG[cat].ur + ' — پریمیم ' + pal.n.ur + ' · ' + layout.n.ur + (photo ? ' · تصویر' : ''),
          en: TAG[cat].en + ' — Premium ' + pal.n.en + ' · ' + layout.n.en + (photo ? ' · Photo' : '')
        },
        build: generic(cat, pal, layout.id, photo, true)
      };
    });
  }

  function genCatWish(cat, count) {
    const pals = CATPALS[cat].map(k => PALS[k]);
    const out = [];
    let n = 0;
    for (let pi = 0; pi < pals.length && n < count; pi++) {
      for (let li = 0; li < 3 && n < count; li++) {
        const layout = LAYOUTS[(pi + li) % LAYOUTS.length];
        const photo = (n % 6 === 5) ? CATPHOTO[cat] : null;
        const pal = pals[pi];
        out.push({
          id: cat + '-v' + String(n + 2).padStart(2, '0'),
          cat, kind: 'wish',
          name: {
            ur: TAG[cat].ur + ' — ' + pal.n.ur + ' · ' + layout.n.ur + (photo ? ' · تصویر' : ''),
            en: TAG[cat].en + ' — ' + pal.n.en + ' · ' + layout.n.en + (photo ? ' · Photo' : '')
          },
          build: genericWish(cat, pal, layout.id, photo)
        });
        n++;
      }
    }
    return out;
  }

  function genPremiumWish(cat) {
    const pals = CATPALS[cat].slice(0, 3).map(k => PALS[k]);
    const layouts = ['royal', 'frame', 'arch'];
    return pals.map((pal, i) => {
      const layout = LAYOUTS.find(l => l.id === layouts[i]);
      const photo = i === 2 ? CATPHOTO[cat] : null;
      return {
        id: cat + '-p0' + (i + 1),
        cat, kind: 'wish', premium: true, badge: '★ Premium',
        name: {
          ur: TAG[cat].ur + ' — پریمیم ' + pal.n.ur + ' · ' + layout.n.ur + (photo ? ' · تصویر' : ''),
          en: TAG[cat].en + ' — Premium ' + pal.n.en + ' · ' + layout.n.en + (photo ? ' · Photo' : '')
        },
        build: genericWish(cat, pal, layout.id, photo, true)
      };
    });
  }

  /* Photo wishing cards: card ke ooper tasveer ka frame — user apni
     photo laga sakta hai (editor mein photo par tap karein → Change image) */
  const MASKN = {
    arch: { ur: 'محراب', en: 'Arch' },
    round: { ur: 'نرم کونے', en: 'Soft corners' },
    circle: { ur: 'گول', en: 'Circle' }
  };
  function genericWishPhoto(cat, pal, mask, photoUrl, isPremium) {
    return function (l) {
      const s = ST[l], { u, T } = mk(l);
      const title = pal.title, body = pal.body, accent = pal.accent;
      const bg = { type: pal.type, c1: pal.c1, c2: pal.c2, angle: pal.angle || 180, overlay: 0 };
      const dec = [sh('frame', 36, 36, 1008, 1368, { stroke: accent, sw: 5 })];
      if (isPremium) dec.unshift(...premiumDec(accent));
      const box = { x: 140, w: 800 };
      const big = isPremium;
      const tagSize = big ? [96, 132] : [90, 126];
      const nameSize = big ? [88, 116] : [82, 110];
      const pw = mask === 'circle' ? 420 : mask === 'arch' ? 520 : 560;
      const ph = mask === 'circle' ? 420 : mask === 'arch' ? 560 : 460;
      const px = Math.round((1080 - pw) / 2);
      const photo = {
        id: uid(), type: 'image', img: E.putImage(photoUrl), x: px, y: 100, w: pw, h: ph,
        mask, fit: 'cover', stroke: accent, sw: 5
      };
      const items = [
        [T(TAG[cat][l], tagSize, 'script', title, box), 6],
        [SH('divider', 500, 30, { stroke: accent, sw: 3 }), 14],
        [T(INV[cat][l], [30, 32], 'body', body, box), 16],
        [T(s.wto, nameSize, 'script', title, box), 10],
        [T(s.wfrom, [26, 28], 'body', body, box), 12],
        [SH('divider', 320, 30, { stroke: accent, sw: 3 }), 12],
        [T(s.wfoot, [24, 26], 'body', body, Object.assign({}, box, { opacity: 0.85 })), 0]
      ];
      const bodyObjs = stack(items, 100 + ph + 40, 1340);
      return { bg, objects: dec.concat([photo]).concat(bodyObjs) };
    };
  }

  function genCatWishPhoto(cat, count) {
    const pals = CATPALS[cat].map(k => PALS[k]);
    const masks = ['arch', 'round', 'circle'];
    const photos = [PHOTO.heart, PHOTO.rose, PHOTO.hands, PHOTO.poppy, PHOTO.couple, PHOTO.table];
    const out = [];
    let n = 0;
    for (let pi = 0; pi < pals.length && n < count; pi++) {
      for (let li = 0; li < 3 && n < count; li++) {
        const pal = pals[pi];
        const mask = masks[(pi + li) % masks.length];
        const photo = photos[n % photos.length];
        out.push({
          id: cat + '-v' + String(n + 2).padStart(2, '0'),
          cat, kind: 'wish',
          name: {
            ur: TAG[cat].ur + ' — ' + pal.n.ur + ' · ' + MASKN[mask].ur,
            en: TAG[cat].en + ' — ' + pal.n.en + ' · ' + MASKN[mask].en
          },
          build: genericWishPhoto(cat, pal, mask, photo)
        });
        n++;
      }
    }
    return out;
  }

  function genPremiumWishPhoto(cat) {
    const pals = CATPALS[cat].slice(0, 3).map(k => PALS[k]);
    const masks = ['arch', 'round', 'circle'];
    const photos = [PHOTO.heart, PHOTO.rose, PHOTO.hands];
    return pals.map((pal, i) => ({
      id: cat + '-p0' + (i + 1),
      cat, kind: 'wish', premium: true, badge: '★ Premium',
      name: {
        ur: TAG[cat].ur + ' — پریمیم ' + pal.n.ur + ' · ' + MASKN[masks[i]].ur,
        en: TAG[cat].en + ' — Premium ' + pal.n.en + ' · ' + MASKN[masks[i]].en
      },
      build: genericWishPhoto(cat, pal, masks[i], photos[i], true)
    }));
  }

  /* Royal (شاہی) — extraordinary style: 8 AI frames + 48 rich frames
     (12 rang x 4 border styles). Frame hi design hai — beech khaali,
     koi baked text nahi, likhai poori editable. */
  const ROYAL_AI = [
    { file: 'frames/royal-maroon.jpg',  name: { ur: 'میرون فریم', en: 'Maroon Frame' }, top: 260, bottom: 1280, box: { x: 150, w: 780 }, pal: { title: '#6b0f1f', body: '#3a0a12', accent: '#a67c00', c1: '#fbf3e4', c2: '#ffffff' } },
    { file: 'frames/royal-emerald.jpg', name: { ur: 'زمرد محراب', en: 'Emerald Arch' }, top: 260, bottom: 1340, box: { x: 160, w: 760 }, pal: { title: '#ffd700', body: '#f5e9c8', accent: '#d4af37', c1: '#0b3d2e', c2: '#06231a' } },
    { file: 'frames/royal-navy.jpg',    name: { ur: 'نیلا محراب', en: 'Navy Arch' },    top: 260, bottom: 1340, box: { x: 160, w: 760 }, pal: { title: '#ffd700', body: '#e8e4d0', accent: '#d4af37', c1: '#0e2a4a', c2: '#081a30' } },
    { file: 'frames/royal-purple.jpg',  name: { ur: 'جامنی محراب', en: 'Purple Arch' }, top: 260, bottom: 1340, box: { x: 160, w: 760 }, pal: { title: '#ffd700', body: '#f5e9c8', accent: '#d4af37', c1: '#2e1065', c2: '#1a0626' } },
    { file: 'frames/royal-teal.jpg',    name: { ur: 'فیروزی محراب', en: 'Teal Arch' }, top: 260, bottom: 1340, box: { x: 160, w: 760 }, pal: { title: '#ffd700', body: '#ecfdf5', accent: '#d4af37', c1: '#0a3d3a', c2: '#041a18' } },
    { file: 'frames/royal-black.jpg',   name: { ur: 'سیاہ سنہری', en: 'Black Gold' },    top: 260, bottom: 1200, box: { x: 150, w: 780 }, pal: { title: '#ffd700', body: '#f5e9c8', accent: '#d4af37', c1: '#111111', c2: '#000000' } },
    { file: 'frames/royal-ivory.jpg',   name: { ur: 'عاجی فریم', en: 'Ivory Frame' },   top: 260, bottom: 1280, box: { x: 150, w: 780 }, pal: { title: '#8a6d1a', body: '#4a3f2a', accent: '#a67c00', c1: '#fbf6ee', c2: '#ffffff' } },
    { file: 'frames/royal-blush.jpg',   name: { ur: 'گلابی فریم', en: 'Blush Frame' },  top: 260, bottom: 1200, box: { x: 150, w: 780 }, pal: { title: '#8e2a3c', body: '#4a2028', accent: '#b76e79', c1: '#fdf3f3', c2: '#ffffff' } }
  ];
  /* [id, naam, dark?, title, body, accent] — dark rangon par sunahri likhai */
  const ROYAL_CW = [
    ['maroon',    { ur: 'شاہی میرون', en: 'Royal Maroon' }, true],
    ['emerald',   { ur: 'زمرد سبز', en: 'Emerald' }, true],
    ['navy',      { ur: 'شاہی نیلا', en: 'Royal Navy' }, true],
    ['purple',    { ur: 'شاہی جامنی', en: 'Royal Purple' }, true],
    ['teal',      { ur: 'فیروزی', en: 'Teal' }, true],
    ['wine',      { ur: 'شرابی', en: 'Wine' }, true],
    ['black',     { ur: 'سیاہ سنہری', en: 'Black Gold' }, true],
    ['plum',      { ur: 'آلو بخارا', en: 'Plum' }, true],
    ['ivory',     { ur: 'عاجی سنہری', en: 'Ivory Gold' }, false, '#8a6d1a', '#4a3f2a', '#a67c00'],
    ['blush',     { ur: 'گلابی', en: 'Blush' }, false, '#8e2a3c', '#4a2028', '#b76e79'],
    ['sage',      { ur: 'مریمئ سبز', en: 'Sage' }, false, '#3f5a1a', '#26331a', '#5a7a2a'],
    ['champagne', { ur: 'شیمپین', en: 'Champagne' }, false, '#8a6d1a', '#4a3f2a', '#a67c00']
  ];
  /* [id, naam, top, bottom, box] */
  const ROYAL_STYLES = [
    ['filigree', { ur: 'فریم', en: 'Filigree' }, 240, 1240, { x: 150, w: 780 }],
    ['arch',     { ur: 'محراب', en: 'Arch' }, 250, 1320, { x: 160, w: 760 }],
    ['double',   { ur: 'دوہرا فریم', en: 'Double Frame' }, 230, 1210, { x: 150, w: 780 }],
    ['bands',    { ur: 'پٹیاں', en: 'Bands' }, 260, 1180, { x: 150, w: 780 }]
  ];
  function genericRoyal(pal, frame) {
    return function (l) {
      const s = ST[l], { u, T } = mk(l);
      const title = pal.title, body = pal.body, accent = pal.accent;
      const bg = { type: 'image', img: E.putImage(frame.file), c1: pal.c1, c2: pal.c2, angle: 180, overlay: 0, fit: 'cover' };
      const box = frame.box;
      const ev = CEV[l];
      const items = [
        [T(s.bism, [30, 20], 'cap', title, box), 12],
        [T(TAG.royal[l], [72, 102], 'script', title, box), 4],
        [T(INV.royal[l], [28, 30], 'body', body, box), 10],
        [T(s.n1 + s.and + s.n2, [66, 96], 'script', title, box), 10],
        [SH('divider', 420, 30, { stroke: accent, sw: 3 }), 10]
      ];
      ev.forEach((e, i) => {
        items.push([T(e.t, [40, 44], 'cap', accent, box), 2]);
        items.push([T(e.d, [30, 32], 'body', body, box), i < 2 ? 10 : 8]);
      });
      items.push([SH('divider', 320, 30, { stroke: accent, sw: 3 }), 10]);
      items.push([T(s.venue, [30, 32], 'body', body, box), 4]);
      items.push([T(s.host, [26, 28], 'body', body, box), 4]);
      items.push([T(s.rsvp, [26, 28], 'body', accent, box), 0]);
      const bodyObjs = stack(items, frame.top, frame.bottom);
      return { bg, objects: bodyObjs };
    };
  }
  function genRoyal() {
    const out = [];
    let n = 0;
    const push = (name, pal, frame) => {
      n++;
      out.push({
        id: 'royal-p' + String(n).padStart(2, '0'),
        cat: 'royal', premium: true, badge: '★ Premium',
        name, build: genericRoyal(pal, frame)
      });
    };
    ROYAL_AI.forEach(f => push(
      { ur: TAG.royal.ur + ' — پریمیم ' + f.name.ur, en: TAG.royal.en + ' — Premium ' + f.name.en },
      f.pal, f));
    ROYAL_CW.forEach(cw => {
      const pal = cw[2]
        ? { title: '#ffd700', body: '#f5e9c8', accent: '#d4af37', c1: '#222222', c2: '#000000' }
        : { title: cw[3], body: cw[4], accent: cw[5], c1: '#fbf6ee', c2: '#ffffff' };
      ROYAL_STYLES.forEach(st => {
        push({
          ur: TAG.royal.ur + ' — پریمیم ' + cw[1].ur + ' · ' + st[1].ur,
          en: TAG.royal.en + ' — Premium ' + cw[1].en + ' · ' + st[1].en
        }, pal, { file: 'frames/royal-' + cw[0] + '-' + st[0] + '.jpg', top: st[2], bottom: st[3], box: st[4] });
      });
    });
    return out;
  }

  g.TEMPLATES = [
    { id: 'mehndi', cat: 'mehndi', name: { ur: 'مہندی — سبز و سنہری', en: 'Mehndi — Green & Gold' }, build: mehndi },
    ...genPremium('mehndi'), ...genCat('mehndi', 17),
    { id: 'barat', cat: 'barat', name: { ur: 'بارات — شاہی میرون', en: 'Barat — Royal Maroon' }, build: barat },
    ...genPremium('barat'), ...genCat('barat', 17),
    { id: 'walima', cat: 'walima', name: { ur: 'ولیمہ — محراب', en: 'Walima — Arch' }, build: walima },
    ...genPremium('walima'), ...genCat('walima', 17),
    { id: 'nikah', cat: 'nikah', name: { ur: 'نکاح — ہلال و ستارے', en: 'Nikah — Crescent & Stars' }, build: nikah },
    ...genPremium('nikah'), ...genCat('nikah', 17),
    { id: 'engagement', cat: 'engagement', name: { ur: 'منگنی — دو انگوٹھیاں', en: 'Engagement — Two Rings' }, build: engagement },
    ...genPremium('engagement'), ...genCat('engagement', 17),
    { id: 'birthday', cat: 'birthday', name: { ur: 'سالگرہ — رنگین', en: 'Birthday — Colourful' }, build: birthday },
    ...genPremium('birthday'), ...genCat('birthday', 17),
    ...genPremium('complete'), ...genCat('complete', 18).map(t => Object.assign(t, { badge: '3-in-1' })),
    ...genPremium('mayoun'), ...genCat('mayoun', 15),
    ...genPremium('sangeet'), ...genCat('sangeet', 15),
    ...genPremium('aqeeqa'), ...genCat('aqeeqa', 15),
    ...genPremium('anniversary'), ...genCat('anniversary', 15),
    ...genPremium('housewarming'), ...genCat('housewarming', 15),
    ...genRoyal(),
    ...genPremiumWish('w_eid'), ...genCatWish('w_eid', 9),
    ...genPremiumWish('w_ramadan'), ...genCatWish('w_ramadan', 9),
    ...genPremiumWish('w_birthday'), ...genCatWish('w_birthday', 9),
    ...genPremiumWish('w_congrats'), ...genCatWish('w_congrats', 9),
    ...genPremiumWish('w_thanks'), ...genCatWish('w_thanks', 9),
    ...genPremiumWish('w_getwell'), ...genCatWish('w_getwell', 9),
    ...genPremiumWishPhoto('w_photo'), ...genCatWishPhoto('w_photo', 9),
    { id: 'blank', cat: 'blank', name: { ur: 'خالی کارڈ', en: 'Blank card' }, build: blank }
  ];
})(window);
