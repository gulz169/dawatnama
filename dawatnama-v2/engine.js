/* ============================================================
   Card engine: canvas rendering, text layout, hit-testing,
   image handling, PDF export. No external libraries.
   ============================================================ */
(function (g) {
  'use strict';
  const W = 1080, H = 1440;
  const RTL_RE = /[\u0590-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

  const FONTS = [
    { name: 'Noto Nastaliq Urdu', group: 'ur', label: 'Nastaliq (نستعلیق)' },
    { name: 'Amiri',              group: 'ur', label: 'Amiri (نسخ)' },
    { name: 'Aref Ruqaa',         group: 'ur', label: 'Aref Ruqaa (رقعہ)' },
    { name: 'Lateef',             group: 'ur', label: 'Lateef (لطیف)' },
    { name: 'Reem Kufi',          group: 'ur', label: 'Reem Kufi (کوفی)' },
    { name: 'Great Vibes',        group: 'en', label: 'Great Vibes' },
    { name: 'Allura',             group: 'en', label: 'Allura' },
    { name: 'Dancing Script',     group: 'en', label: 'Dancing Script' },
    { name: 'Playfair Display',   group: 'en', label: 'Playfair Display' },
    { name: 'Cinzel',             group: 'en', label: 'Cinzel' },
    { name: 'Cormorant Garamond', group: 'en', label: 'Cormorant Garamond' },
    { name: 'Montserrat',         group: 'en', label: 'Montserrat' }
  ];

  /* ---------- images ---------- */
  const imgStore = {}, imgCache = {};
  let imgCounter = 0;

  const imgByUrl = {};
  function putImage(url) {
    /* Aik hi URL dobara aaye to wohi key wapas — warna thumbnails
       har bar nayi image load karte aur redraw loop ban jata. */
    if (imgByUrl[url]) return imgByUrl[url];
    const k = 'img' + (++imgCounter) + '_' + Date.now().toString(36);
    imgStore[k] = url; imgByUrl[url] = k;
    return k;
  }
  function getImage(k) {
    if (!k || !imgStore[k]) return null;
    let im = imgCache[k];
    if (!im) {
      im = new Image();
      /* Remote (Unsplash waghera) tasveerein CORS ke saath load karein
         taake canvas "tainted" na ho aur PNG/PDF export chalta rahe. */
      if (/^https?:\/\//i.test(imgStore[k])) im.crossOrigin = 'anonymous';
      im.onload = () => { im._ok = true; if (g.Engine.onImageLoad) g.Engine.onImageLoad(); };
      im.onerror = () => { im._bad = true; };
      im.src = imgStore[k];
      imgCache[k] = im;
    }
    return im._ok ? im : null;
  }
  function addImageFile(file) {
    return new Promise((res, rej) => {
      const fr = new FileReader();
      fr.onerror = rej;
      fr.onload = () => {
        const im = new Image();
        im.onerror = rej;
        im.onload = () => {
          const max = 2000;
          const r = Math.min(1, max / Math.max(im.width, im.height));
          const c = document.createElement('canvas');
          c.width = Math.round(im.width * r);
          c.height = Math.round(im.height * r);
          c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
          const type = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
          const url = c.toDataURL(type, 0.9);
          const k = putImage(url);
          const im2 = new Image();
          im2.onload = () => { im2._ok = true; imgCache[k] = im2; res({ key: k, w: c.width, h: c.height }); };
          im2.onerror = rej;
          im2.src = url;
        };
        im.src = fr.result;
      };
      fr.readAsDataURL(file);
    });
  }

  /* ---------- fonts ---------- */
  function fontStr(o) {
    return (o.italic ? 'italic ' : '') + (o.bold ? 'bold ' : '') + Math.max(1, o.size) +
      'px "' + o.font + '", "Noto Naskh Arabic", "Segoe UI", Arial, sans-serif';
  }
  function loadFontStr(str, text) {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    return document.fonts.load(str, text || 'Aa').catch(() => {});
  }
  function loadAllFonts() {
    return Promise.all(FONTS.map(f =>
      loadFontStr('40px "' + f.name + '"', f.group === 'ur' ? 'اردو ابپ' : 'Aa Bb')));
  }
  function ensureDocFonts(doc) {
    return Promise.all(doc.objects.filter(o => o.type === 'text')
      .map(o => loadFontStr(fontStr(o), (o.text || '').slice(0, 80))));
  }

  /* ---------- text layout ---------- */
  let _sc = null;
  function scratch() {
    if (!_sc) _sc = document.createElement('canvas').getContext('2d');
    return _sc;
  }
  function layoutText(c, o) {
    c.font = fontStr(o);
    const rtl = o.dir === 'rtl' || (o.dir !== 'ltr' && RTL_RE.test(o.text || ''));
    c.direction = rtl ? 'rtl' : 'ltr';
    if ('letterSpacing' in c) c.letterSpacing = rtl ? '0px' : ((o.spacing || 0) + 'px');
    const lines = [];
    String(o.text || '').split('\n').forEach(par => {
      if (par === '') { lines.push(''); return; }
      const words = par.split(' ');
      let cur = '';
      words.forEach(w => {
        const t = cur ? cur + ' ' + w : w;
        if (cur && c.measureText(t).width > o.w) { lines.push(cur); cur = w; } else cur = t;
      });
      lines.push(cur);
    });
    const lh = o.size * o.lh;
    return { lines, lh, h: Math.max(lh, lines.length * lh), rtl };
  }
  function textHeight(o) { return layoutText(scratch(), o).h; }
  function objH(o) { return o.type === 'text' ? (o._h || o.size * o.lh) : o.h; }

  /* ---------- paths ---------- */
  function rrect(c, x, y, w, h, r) {
    r = Math.max(0, Math.min(r || 0, Math.abs(w) / 2, Math.abs(h) / 2));
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function archPath(c, x, y, w, h) {
    const r = Math.min(w / 2, h);
    c.beginPath();
    c.moveTo(x, y + h);
    c.lineTo(x, y + r);
    c.arc(x + w / 2, y + r, w / 2, Math.PI, 0);
    c.lineTo(x + w, y + h);
    c.closePath();
  }
  function maskPath(c, m, w, h) {
    if (m === 'circle') { c.beginPath(); c.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); }
    else if (m === 'arch') archPath(c, 0, 0, w, h);
    else if (m === 'round') rrect(c, 0, 0, w, h, Math.min(w, h) * 0.08);
    else { c.beginPath(); c.rect(0, 0, w, h); }
  }
  function paint(c, o, rule) {
    if (o.fill) { c.fillStyle = o.fill; rule ? c.fill(rule) : c.fill(); }
    if (o.stroke && o.sw > 0) { c.strokeStyle = o.stroke; c.lineWidth = o.sw; c.lineJoin = 'round'; c.stroke(); }
  }
  function diamond(c, x, y, d) {
    c.beginPath(); c.moveTo(x, y - d); c.lineTo(x + d, y); c.lineTo(x, y + d); c.lineTo(x - d, y); c.closePath(); c.fill();
  }

  function drawShape(c, o) {
    const w = o.w, h = o.h;
    switch (o.shape) {
      case 'rect': rrect(c, 0, 0, w, h, o.radius); paint(c, o); break;
      case 'ellipse':
        c.beginPath(); c.ellipse(w / 2, h / 2, Math.abs(w / 2), Math.abs(h / 2), 0, 0, Math.PI * 2); paint(c, o); break;
      case 'arch': archPath(c, 0, 0, w, h); paint(c, o); break;
      case 'line':
        c.beginPath(); c.moveTo(0, h / 2); c.lineTo(w, h / 2);
        c.strokeStyle = o.stroke || o.fill || '#000'; c.lineWidth = o.sw || 3; c.lineCap = 'round'; c.stroke(); break;
      case 'frame': {
        const sw = o.sw || 4, gap = o.gap || 18, col = o.stroke || o.fill || '#000';
        c.strokeStyle = col; c.lineWidth = sw;
        rrect(c, sw / 2, sw / 2, w - sw, h - sw, o.radius); c.stroke();
        c.lineWidth = Math.max(1, sw / 2);
        const i = sw + gap;
        rrect(c, i, i, w - 2 * i, h - 2 * i, Math.max(0, (o.radius || 0) - gap)); c.stroke();
        c.fillStyle = col; const d = sw * 2.2;
        [[i, i], [w - i, i], [i, h - i], [w - i, h - i]].forEach(p => diamond(c, p[0], p[1], d));
        break;
      }
      case 'divider': {
        const col = o.stroke || o.fill || '#000', sw = o.sw || 3;
        const d = Math.min(h / 2, 14), gap = d * 2.4, my = h / 2;
        c.strokeStyle = col; c.fillStyle = col; c.lineWidth = sw; c.lineCap = 'round';
        c.beginPath(); c.moveTo(0, my); c.lineTo(w / 2 - gap, my); c.moveTo(w / 2 + gap, my); c.lineTo(w, my); c.stroke();
        diamond(c, w / 2, my, d);
        diamond(c, w / 2 - gap * 0.62, my, d * 0.42);
        diamond(c, w / 2 + gap * 0.62, my, d * 0.42);
        break;
      }
      case 'star': {
        const R = Math.min(w, h) / 2, cx = w / 2, cy = h / 2;
        c.beginPath();
        [0, Math.PI / 4].forEach(off => {
          for (let k = 0; k < 4; k++) {
            const a = off + k * Math.PI / 2 - Math.PI / 2;
            const px = cx + R * Math.cos(a), py = cy + R * Math.sin(a);
            k === 0 ? c.moveTo(px, py) : c.lineTo(px, py);
          }
          c.closePath();
        });
        paint(c, o); break;
      }
      case 'crescent': {
        const R = Math.min(w, h) / 2, cx = w / 2, cy = h / 2;
        c.beginPath();
        c.arc(cx, cy, R, 0, Math.PI * 2);
        c.moveTo(cx + R * 0.22 + R * 0.78, cy);
        c.arc(cx + R * 0.22, cy, R * 0.78, 0, Math.PI * 2);
        paint(c, o, 'evenodd'); break;
      }
    }
  }

  /* ---------- drawing ---------- */
  function drawBg(c, bg) {
    if (bg.type === 'gradient') {
      const a = (bg.angle == null ? 180 : bg.angle) * Math.PI / 180;
      const r = (Math.abs(W * Math.sin(a)) + Math.abs(H * Math.cos(a))) / 2;
      const dx = Math.sin(a) * r, dy = -Math.cos(a) * r;
      const gr = c.createLinearGradient(W / 2 - dx, H / 2 - dy, W / 2 + dx, H / 2 + dy);
      gr.addColorStop(0, bg.c1 || '#ffffff'); gr.addColorStop(1, bg.c2 || '#000000');
      c.fillStyle = gr; c.fillRect(0, 0, W, H);
    } else if (bg.type === 'image') {
      c.fillStyle = bg.c1 || '#ffffff'; c.fillRect(0, 0, W, H);
      const im = getImage(bg.img);
      if (im) {
        /* fit: 'cover' (default, bhar dein) ya 'contain' (poori tasveer) */
        const r = bg.fit === 'contain'
          ? Math.min(W / im.width, H / im.height)
          : Math.max(W / im.width, H / im.height);
        const dw = im.width * r, dh = im.height * r;
        const blur = Math.max(0, Math.min(24, bg.blur || 0));
        if (blur > 0) {
          /* Blur kinaron se kha jata hai, is liye thora bara draw karein */
          const m = blur * 3;
          c.save();
          if ('filter' in c) c.filter = 'blur(' + blur + 'px)';
          c.drawImage(im, (W - dw) / 2 - m, (H - dh) / 2 - m, dw + m * 2, dh + m * 2);
          c.restore();
        } else {
          c.drawImage(im, (W - dw) / 2, (H - dh) / 2, dw, dh);
        }
      }
      if (bg.overlay > 0) { c.fillStyle = 'rgba(0,0,0,' + bg.overlay + ')'; c.fillRect(0, 0, W, H); }
    } else {
      c.fillStyle = bg.c1 || '#ffffff'; c.fillRect(0, 0, W, H);
    }
  }

  function drawObj(c, o, opt) {
    c.save();
    let h = o.h, L = null;
    if (o.type === 'text') { L = layoutText(c, o); o._h = L.h; h = L.h; }
    c.globalAlpha = o.opacity == null ? 1 : o.opacity;
    c.translate(o.x + o.w / 2, o.y + h / 2);
    if (o.rot) c.rotate(o.rot * Math.PI / 180);
    c.translate(-o.w / 2, -h / 2);

    if (o.type === 'text') {
      if (o.shadow) { c.shadowColor = 'rgba(0,0,0,.4)'; c.shadowBlur = 10; c.shadowOffsetY = 3; }
      c.fillStyle = o.color; c.textBaseline = 'middle'; c.textAlign = o.align;
      const ax = o.align === 'left' ? 0 : o.align === 'right' ? o.w : o.w / 2;
      L.lines.forEach((ln, i) => c.fillText(ln, ax, L.lh * (i + 0.5)));
    } else if (o.type === 'shape') {
      drawShape(c, o);
    } else if (o.type === 'image') {
      const im = getImage(o.img);
      if (im) {
        c.save(); maskPath(c, o.mask, o.w, o.h); c.clip();
        const fit = o.fit === 'contain' ? Math.min : Math.max;
        const r = fit(o.w / im.width, o.h / im.height), dw = im.width * r, dh = im.height * r;
        c.drawImage(im, (o.w - dw) / 2, (o.h - dh) / 2, dw, dh);
        c.restore();
      } else if (!opt.forExport) {
        c.save(); maskPath(c, o.mask, o.w, o.h);
        c.fillStyle = 'rgba(128,128,128,.25)'; c.fill();
        c.setLineDash([14, 10]); c.strokeStyle = 'rgba(255,255,255,.8)'; c.lineWidth = 3; c.stroke(); c.setLineDash([]);
        c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 6; c.lineCap = 'round';
        const m = Math.min(o.w, o.h) * 0.12;
        c.beginPath(); c.moveTo(o.w / 2 - m, o.h / 2); c.lineTo(o.w / 2 + m, o.h / 2);
        c.moveTo(o.w / 2, o.h / 2 - m); c.lineTo(o.w / 2, o.h / 2 + m); c.stroke();
        c.restore();
      }
      if ((im || !opt.forExport) && o.stroke && o.sw > 0) {
        maskPath(c, o.mask, o.w, o.h); c.strokeStyle = o.stroke; c.lineWidth = o.sw; c.stroke();
      }
    }
    c.restore();
  }

  function toLocal(o, px, py) {
    const h = objH(o), cx = o.x + o.w / 2, cy = o.y + h / 2;
    const a = -(o.rot || 0) * Math.PI / 180, dx = px - cx, dy = py - cy;
    return { x: dx * Math.cos(a) - dy * Math.sin(a) + o.w / 2, y: dx * Math.sin(a) + dy * Math.cos(a) + h / 2 };
  }
  function objHit(o, px, py, pad) {
    const l = toLocal(o, px, py), h = objH(o);
    pad = pad || 0;
    const vp = o.type === 'shape' && (o.shape === 'line' || o.shape === 'divider') ? Math.max(pad, 18) : pad;
    return l.x >= -pad && l.x <= o.w + pad && l.y >= -vp && l.y <= h + vp;
  }
  function handleHit(o, px, py, hs) {
    const l = toLocal(o, px, py), h = objH(o), z = 24 * hs;
    if (Math.hypot(l.x - o.w / 2, l.y + 46 * hs) <= z) return 'rot';
    if (Math.abs(l.x - o.w) <= z && Math.abs(l.y - h) <= z) return 'se';
    return null;
  }
  function drawSel(c, o, hs) {
    const h = objH(o);
    c.save();
    c.translate(o.x + o.w / 2, o.y + h / 2);
    if (o.rot) c.rotate(o.rot * Math.PI / 180);
    c.translate(-o.w / 2, -h / 2);
    c.lineWidth = 2 * hs; c.strokeStyle = '#2f80ff'; c.setLineDash([8 * hs, 5 * hs]);
    c.strokeRect(0, 0, o.w, h); c.setLineDash([]);
    const z = 22 * hs; c.fillStyle = '#fff'; c.lineWidth = 3 * hs;
    c.beginPath(); c.rect(o.w - z / 2, h - z / 2, z, z); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(o.w / 2, 0); c.lineTo(o.w / 2, -46 * hs); c.stroke();
    c.beginPath(); c.arc(o.w / 2, -46 * hs, z / 2, 0, Math.PI * 2); c.fill(); c.stroke();
    c.restore();
  }

  function render(c, doc, opt) {
    opt = opt || {};
    const s = opt.scale || 1;
    c.save();
    c.setTransform(s, 0, 0, s, 0, 0);
    c.clearRect(0, 0, W, H);
    drawBg(c, doc.bg);
    doc.objects.forEach(o => { if (!o.hidden) drawObj(c, o, opt); });
    if (!opt.forExport) {
      const hs = opt.hs || 1;
      const sel = opt.sel && doc.objects.find(x => x.id === opt.sel);
      if (sel) drawSel(c, sel, hs);
      if (opt.guides) {
        c.save(); c.strokeStyle = '#ff3d71'; c.lineWidth = 2 * hs; c.setLineDash([10 * hs, 8 * hs]);
        if (opt.guides.v) { c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.stroke(); }
        if (opt.guides.h) { c.beginPath(); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke(); }
        c.restore();
      }
    }
    c.restore();
  }

  /* ---------- PDF (single image page, no library) ---------- */
  function buildPdf(jpeg, iw, ih) {
    const enc = new TextEncoder();
    const pw = Math.round(iw * 0.5), ph = Math.round(ih * 0.5);
    const parts = [], offs = [];
    let len = 0;
    const push = b => { if (typeof b === 'string') b = enc.encode(b); parts.push(b); len += b.length; };
    const obj = (n, body) => { offs[n] = len; push(n + ' 0 obj\n'); push(body); push('\nendobj\n'); };
    push('%PDF-1.4\n');
    obj(1, '<< /Type /Catalog /Pages 2 0 R >>');
    obj(2, '<< /Type /Pages /Kids [3 0 R] /Count 1 >>');
    obj(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + pw + ' ' + ph + '] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>');
    const cs = 'q ' + pw + ' 0 0 ' + ph + ' 0 0 cm /Im0 Do Q';
    obj(4, '<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream');
    offs[5] = len;
    push('5 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + iw + ' /Height ' + ih +
      ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + jpeg.length + ' >>\nstream\n');
    push(jpeg); push('\nendstream\nendobj\n');
    const xr = len;
    let x = 'xref\n0 6\n0000000000 65535 f \n';
    for (let i = 1; i <= 5; i++) x += String(offs[i]).padStart(10, '0') + ' 00000 n \n';
    push(x + 'trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n' + xr + '\n%%EOF');
    const out = new Uint8Array(len); let p = 0;
    parts.forEach(b => { out.set(b, p); p += b.length; });
    return out;
  }

  g.Engine = {
    W, H, FONTS, render, objH, objHit, handleHit, toLocal, textHeight, fontStr,
    loadAllFonts, ensureDocFonts, loadFontStr, addImageFile, getImage, putImage, buildPdf,
    onImageLoad: null
  };
})(window);
