/* محرك صفحات الرياضيات 3-1 التفاعلية: الرسوم البيانية، أدوات التحكم، الأسئلة، والتقدم */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const FEM = document.documentElement.classList.contains('fem');
  const FW = {"تحقق من إجابتي": "تحققي من إجابتي", "حاول مجددًا": "حاولي مجددًا", "ضع النقطة على الرسم أولًا": "ضعي النقطة على الرسم أولًا", "صنّف كل العناصر أولًا": "صنّفي كل العناصر أولًا", "راجع خطوات الحل، فهناك خطوة تحتاج إلى تدقيق.": "راجعي خطوات الحل، فهناك خطوة تحتاج إلى تدقيق.", "تحقق": "تحققي", "تحقق من موضع النقطة": "تحققي من موضع النقطة", "تحقق من فهمك": "تحققي من فهمك", "تحقق من المطابقة": "تحققي من المطابقة", "تحقق من التصنيف": "تحققي من التصنيف", "تحقق من الترتيب": "تحققي من الترتيب", "اكتب إجابتك": "اكتبي إجابتك", "اكتب إجابتك أولًا": "اكتبي إجابتك أولًا", "افصل بين الإجابات بفاصلة": "افصلي بين الإجابات بفاصلة", "اعرض الحل": "اعرضي الحل", "اعرض التلميح": "اعرضي التلميح", "اضغط على الخطوة التي تظن أن فيها الخطأ": "اضغطي على الخطوة التي تظنين أن فيها الخطأ", "ارجع إلى المفهوم الأساسي في الشرح.": "ارجعي إلى الفكرة الأساسية في الشرح.", "ارجع إلى الشرح والنشاط التفاعلي، ثم أعد الاختبار.": "لا بأس؛ ارجعي إلى الشرح والنشاط التفاعلي، ثم أعيدي الاختبار، وستتحسن نتيجتك.", "اختر كل الإجابات الصحيحة": "اختاري كل الإجابات الصحيحة", "اختر حرفًا لكل عنصر أولًا": "اختاري حرفًا لكل عنصر أولًا", "اختر إجابة واحدة على الأقل": "اختاري إجابة واحدة على الأقل", "اختر إجابة أولًا": "اختاري إجابة أولًا", "ابدأ الحل خطوة بخطوة": "ابدئي الحل خطوة بخطوة", "أكمل كل الفراغات أولًا": "أكملي كل الفراغات أولًا", "أكمل الفراغات": "أكملي الفراغات", "أداء جيد جدًا؛ راجع الأسئلة التي احتجت فيها إلى أكثر من محاولة.": "أداء جميل جدًّا! راجعي الأسئلة التي احتجتِ فيها إلى أكثر من محاولة لتكسبي النجمة الثالثة.", "ممتاز! أتقنت أهداف هذا الدرس.": "ممتازة! أتقنتِ أهداف هذا الدرس، وكسبتِ وسامه.", "أعد الاختبار": "أعيدي الاختبار", "اكتشف الخطأ": "اكتشفي الخطأ", "لم أتمكن من قراءة الإجابة؛ اكتبها عددًا أو كسرًا مثل 3/4 أو 2.5.": "لم أتمكن من قراءة الإجابة؛ اكتبيها عددًا أو كسرًا مثل 3/4 أو 2.5.", "تعذّر تشغيل النشاط في هذا المتصفح.": "تعذّر تشغيل النشاط في هذا المتصفح.", "اختر": "اختاري"};
  const W = s => (FEM && FW[s]) || s;
  const LIVELY = document.documentElement.classList.contains('lively');
  const RM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const PR_OK = ['أحسنتِ! 🌟', 'رائعة! ✨', 'تفكير علمي جميل 💡', 'ممتازة، استمري!', 'هكذا تفكر العالِمة 🔬', 'يا سلام عليكِ! 👏', 'إجابة واثقة 💪'];
  const PR_BAD = ['لا بأس، الخطأ خطوة في طريق الفهم 🌱', 'قربتِ! جرّبي مرة أخرى 💪', 'خذي نفَسًا، واقرئي السؤال من جديد 🌿', 'كل عالِمة تخطئ ثم تكتشف 🔍'];
  const CONF = ['#f7b538', '#f2716b', '#8b6ee8', '#33b493', '#4aa8f0', '#ff8fb8'];
  function burst(host, x, y) {
    if (RM || !host) return;
    for (let i = 0; i < 16; i++) {
      const sp = document.createElement('i'); sp.className = 'spark'; const a = Math.random() * 6.283, d = 28 + Math.random() * 56;
      sp.style.cssText = 'left:' + x + 'px;top:' + y + 'px;background:' + CONF[i % CONF.length] + ';--dx:' + (Math.cos(a) * d).toFixed(0) + 'px;--dy:' + (Math.sin(a) * d).toFixed(0) + 'px';
      host.appendChild(sp); setTimeout(() => sp.remove(), 950);
    }
  }
  function burstAt(host, target) {
    if (!host || !target) return; const hb = host.getBoundingClientRect(), tb = target.getBoundingClientRect();
    burst(host, tb.left - hb.left + Math.min(60, tb.width / 2), tb.top - hb.top + 16);
  }
  function confetti() {
    if (RM) return;
    const c = document.createElement('canvas'); c.className = 'confetti'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
    const g = c.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1), w = innerWidth, h = innerHeight;
    c.width = w * dpr; c.height = h * dpr; g.scale(dpr, dpr);
    const P = []; for (let i = 0; i < 150; i++) P.push({ x: w / 2 + (Math.random() - 0.5) * w * 0.5, y: h * 0.42, vx: (Math.random() - 0.5) * 10, vy: -Math.random() * 12 - 3, r: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.35, a: 6 + Math.random() * 7, b: 4 + Math.random() * 4, c: CONF[i % CONF.length] });
    const t0 = performance.now();
    (function fr(t) {
      const dt = t - t0; g.clearRect(0, 0, w, h);
      P.forEach(p => { p.vy += 0.27; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.max(0, 1 - dt / 3000); g.fillStyle = p.c; g.fillRect(-p.a / 2, -p.b / 2, p.a, p.b); g.restore(); });
      if (dt < 3000) requestAnimationFrame(fr); else c.remove();
    })(t0);
  }
  function starsOf(best, n, done) { if (!done && !best) return 0; const r = best / (n || 1); return r >= 0.9 ? 3 : r >= 0.7 ? 2 : 1; }
  function starStr(k) { return '★★★'.slice(0, k) + '☆☆☆'.slice(0, 3 - k); }
  let UID = 0;
  const PLOTS = [];

  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* التخزين غير متاح */ } }
  };
  function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function cssv(n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); }
  function fmt(x, d) {
    if (d == null) d = 2;
    if (typeof x !== 'number' || Number.isNaN(x)) return 'غير معرّفة';
    if (!Number.isFinite(x)) return x > 0 ? '∞' : '-∞';
    const p = Math.pow(10, d); let v = Math.round(x * p) / p; if (Object.is(v, -0)) v = 0;
    return String(v);
  }
  function sgn(x, d) { const s = fmt(Math.abs(x), d); return (x < 0 ? '- ' : '+ ') + s; }
  function tex(node, s, display) {
    if (window.katex) { try { window.katex.render(s, node, { throwOnError: false, displayMode: !!display }); return; } catch (e) { /* يكمل */ } }
    node.textContent = s;
  }
  function math(root) {
    if (window.renderMathInElement && root) {
      window.renderMathInElement(root, {
        delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }],
        throwOnError: false, ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'input']
      });
    }
  }

  /* ---------- الرسم البياني ---------- */
  const COL = { c1: '--teal-mid', c2: '--coral', c3: '--blue', c4: '--violet', c5: '--gold', ink: '--ink', mute: '--mute', ok: '--ok', bad: '--bad', grid: '--grid', grid2: '--grid2', axis: '--axis', paper: '--paper', bg: '--bg' };
  function color(c) { if (!c) c = 'c1'; return COL[c] ? cssv(COL[c]) : c; }
  function niceStep(range, target) {
    const raw = range / Math.max(1, target); const p = Math.pow(10, Math.floor(Math.log10(raw))); const m = raw / p;
    return (m < 1.5 ? 1 : m < 3 ? 2 : m < 7 ? 5 : 10) * p;
  }
  function piLabel(k) { // k بأجزاء π/2
    const map = { 0: '0', 1: 'π/2', 2: 'π', 3: '3π/2', 4: '2π', 5: '5π/2', 6: '3π', 7: '7π/2', 8: '4π' };
    const a = Math.abs(k); const s = map[a] || (a % 2 === 0 ? (a / 2) + 'π' : a + 'π/2');
    return (k < 0 ? '-' : '') + s;
  }

  class Plot {
    constructor(host, v) {
      host.classList.add('fig'); this.host = host;
      this.cv = document.createElement('canvas'); this.cv.setAttribute('dir', 'ltr'); host.appendChild(this.cv);
      this.cv.setAttribute('role', 'img'); this.cv.setAttribute('aria-label', 'تمثيل بياني تفاعلي');
      this.g = this.cv.getContext('2d');
      this.v0 = Object.assign({ xmin: -10, xmax: 10, ymin: -10, ymax: 10, equal: false, xlab: 'x', ylab: 'y', ticks: 'num', xstep: null, ystep: null, origin: true }, v || {});
      this.v = Object.assign({}, this.v0); this.draw = null; this.drags = []; this.W = 0; this.H = 0; this.active = null;
      this.ro = new ResizeObserver(() => this.render()); this.ro.observe(host);
      PLOTS.push(this); this._bind();
    }
    set(v) { Object.assign(this.v0, v); this.render(); }
    _fit() {
      const v = Object.assign({}, this.v0);
      if (v.equal && this.W && this.H) {
        const ux = (v.xmax - v.xmin) / this.W, uy = (v.ymax - v.ymin) / this.H;
        if (ux > uy) { const c = (v.ymax + v.ymin) / 2, h = ux * this.H / 2; v.ymin = c - h; v.ymax = c + h; }
        else { const c = (v.xmax + v.xmin) / 2, w = uy * this.W / 2; v.xmin = c - w; v.xmax = c + w; }
      }
      this.v = v;
    }
    X(x) { return (x - this.v.xmin) / (this.v.xmax - this.v.xmin) * this.W; }
    Y(y) { return this.H - (y - this.v.ymin) / (this.v.ymax - this.v.ymin) * this.H; }
    wx(px) { return this.v.xmin + px / this.W * (this.v.xmax - this.v.xmin); }
    wy(py) { return this.v.ymin + (this.H - py) / this.H * (this.v.ymax - this.v.ymin); }
    render() {
      const r = this.host.getBoundingClientRect(); if (!r.width || !r.height) return;
      const d = window.devicePixelRatio || 1; this.W = r.width; this.H = r.height;
      this.cv.width = Math.round(r.width * d); this.cv.height = Math.round(r.height * d);
      const g = this.g; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, this.W, this.H); try { g.direction = 'ltr'; } catch (e) { /* قديم */ }
      this._fit(); if (!this.v.bare) this._axes();
      if (this.draw) { try { this.draw(this); } catch (e) { console.error(e); } }
    }
    _axes() {
      const g = this.g, v = this.v, W = this.W, H = this.H;
      let xs = v.xstep || niceStep(v.xmax - v.xmin, W / 58), ys = v.ystep || niceStep(v.ymax - v.ymin, H / 46);
      if (v.ticks === 'pi') xs = v.xstep || (Math.PI / 2);
      if (v.ticks === 'deg') xs = v.xstep || 90;
      g.lineWidth = 1;
      g.strokeStyle = color('grid');
      g.beginPath();
      for (let x = Math.ceil(v.xmin / xs) * xs; x <= v.xmax + 1e-9; x += xs) { const px = Math.round(this.X(x)) + .5; g.moveTo(px, 0); g.lineTo(px, H); }
      for (let y = Math.ceil(v.ymin / ys) * ys; y <= v.ymax + 1e-9; y += ys) { const py = Math.round(this.Y(y)) + .5; g.moveTo(0, py); g.lineTo(W, py); }
      g.stroke();
      const ax = color('axis'); g.strokeStyle = ax; g.lineWidth = 1.4;
      const oy = Math.min(Math.max(this.Y(0), 0), H), ox = Math.min(Math.max(this.X(0), 0), W);
      g.beginPath(); g.moveTo(0, oy); g.lineTo(W, oy); g.moveTo(ox, 0); g.lineTo(ox, H); g.stroke();
      // رؤوس الأسهم
      g.fillStyle = ax;
      g.beginPath(); g.moveTo(W, oy); g.lineTo(W - 9, oy - 4); g.lineTo(W - 9, oy + 4); g.fill();
      g.beginPath(); g.moveTo(ox, 0); g.lineTo(ox - 4, 9); g.lineTo(ox + 4, 9); g.fill();
      const small = W < 420; const fs = small ? 11 : 12;
      g.font = fs + 'px "Plex Arabic", system-ui, sans-serif'; g.fillStyle = color('mute');
      const every = small ? 2 : 1;
      g.textAlign = 'center'; g.textBaseline = 'top';
      let k = 0;
      for (let x = Math.ceil(v.xmin / xs) * xs; x <= v.xmax + 1e-9; x += xs, k++) {
        if (Math.abs(x) < xs * 1e-6) continue; const px = this.X(x); if (px < 12 || px > W - 14) continue;
        const idx = Math.round(x / xs); if (idx % every) continue;
        let lab = v.ticks === 'pi' ? piLabel(Math.round(x / (Math.PI / 2))) : v.ticks === 'deg' ? (Math.round(x) + '°') : fmt(x, 3);
        const ty = Math.min(oy + 4, H - fs - 3); this._halo(lab, px, ty);
      }
      g.textAlign = 'right'; g.textBaseline = 'middle';
      for (let y = Math.ceil(v.ymin / ys) * ys; y <= v.ymax + 1e-9; y += ys) {
        if (Math.abs(y) < ys * 1e-6) continue; const py = this.Y(y); if (py < 14 || py > H - 10) continue;
        const idx = Math.round(y / ys); if (idx % every) continue;
        const tx = Math.max(ox - 5, 26); this._halo(fmt(y, 3), tx, py);
      }
      g.font = 'italic 15px "Times New Roman", serif'; g.fillStyle = ax;
      g.textAlign = 'right'; g.textBaseline = 'bottom'; g.fillText(v.xlab, W - 6, oy - 6);
      g.textAlign = 'left'; g.textBaseline = 'top'; g.fillText(v.ylab, ox + 8, 4);
      if (v.origin && this.X(0) > 0 && this.X(0) < W && this.Y(0) > 0 && this.Y(0) < H) {
        g.font = 'italic 13px "Times New Roman", serif'; g.textAlign = 'right'; g.textBaseline = 'top'; g.fillText('O', ox - 4, oy + 3);
      }
    }
    _halo(t, x, y) { const g = this.g; g.save(); g.lineWidth = 3.5; g.strokeStyle = color('paper'); g.lineJoin = 'round'; g.strokeText(t, x, y); g.restore(); g.fillText(t, x, y); }
    fn(f, c, o) {
      o = o || {}; const g = this.g, v = this.v; const a = o.from != null ? Math.max(o.from, v.xmin) : v.xmin, b = o.to != null ? Math.min(o.to, v.xmax) : v.xmax;
      if (b <= a) return;
      g.save(); g.strokeStyle = color(c); g.lineWidth = o.w || 2.6; g.lineJoin = 'round'; g.lineCap = 'round'; if (o.dash) g.setLineDash(o.dash);
      g.beginPath(); const n = Math.max(240, Math.ceil(this.W * 1.6)); let pen = false, pp = 0, py0 = 0;
      for (let i = 0; i <= n; i++) {
        const x = a + (b - a) * i / n; let y; try { y = f(x); } catch (e) { y = NaN; }
        if (typeof y !== 'number' || !Number.isFinite(y)) { pen = false; continue; }
        let py = this.Y(y); const brk = pen && (Math.abs(py - pp) > this.H * 0.85 || (o.jump != null && Math.abs(y - py0) > o.jump));
        py = Math.max(-this.H * 3, Math.min(this.H * 4, py));
        if (!pen || brk) g.moveTo(this.X(x), py); else g.lineTo(this.X(x), py);
        pen = true; pp = py; py0 = y;
      }
      g.stroke(); g.restore();
    }
    param(fx, fy, t0, t1, c, o) {
      o = o || {}; const g = this.g; g.save(); g.strokeStyle = color(c); g.lineWidth = o.w || 2.6; if (o.dash) g.setLineDash(o.dash);
      g.beginPath(); const n = o.n || 720; let pen = false;
      for (let i = 0; i <= n; i++) { const t = t0 + (t1 - t0) * i / n; const x = fx(t), y = fy(t); if (!Number.isFinite(x) || !Number.isFinite(y)) { pen = false; continue; } const px = this.X(x), py = this.Y(y); if (!pen) g.moveTo(px, py); else g.lineTo(px, py); pen = true; }
      if (o.fill) { g.fillStyle = color(o.fill); g.globalAlpha = o.alpha || .15; g.fill(); g.globalAlpha = 1; }
      g.stroke(); g.restore();
    }
    implicit(F, c, o) {
      o = o || {}; const g = this.g, s = o.cell || 4; const nx = Math.ceil(this.W / s) + 1, ny = Math.ceil(this.H / s) + 1;
      const val = new Float64Array(nx * ny);
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) val[j * nx + i] = F(this.wx(i * s), this.wy(j * s));
      g.save(); g.strokeStyle = color(c); g.lineWidth = o.w || 2.6; g.lineCap = 'round'; g.beginPath();
      const lerp = (a, b) => a / (a - b);
      for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
        const a = val[j * nx + i], b = val[j * nx + i + 1], cc = val[(j + 1) * nx + i + 1], d = val[(j + 1) * nx + i];
        const pts = []; const x0 = i * s, y0 = j * s;
        if ((a > 0) !== (b > 0)) pts.push([x0 + s * lerp(a, b), y0]);
        if ((b > 0) !== (cc > 0)) pts.push([x0 + s, y0 + s * lerp(b, cc)]);
        if ((d > 0) !== (cc > 0)) pts.push([x0 + s * lerp(d, cc), y0 + s]);
        if ((a > 0) !== (d > 0)) pts.push([x0, y0 + s * lerp(a, d)]);
        if (pts.length >= 2) { g.moveTo(pts[0][0], pts[0][1]); g.lineTo(pts[1][0], pts[1][1]); if (pts.length === 4) { g.moveTo(pts[2][0], pts[2][1]); g.lineTo(pts[3][0], pts[3][1]); } }
      }
      g.stroke(); g.restore();
    }
    pt(x, y, c, o) {
      o = o || {}; if (!Number.isFinite(x) || !Number.isFinite(y)) return; const g = this.g; const px = this.X(x), py = this.Y(y), r = o.r || 5.5;
      g.save(); g.beginPath(); g.arc(px, py, r, 0, Math.PI * 2);
      if (o.hollow) { g.fillStyle = color('paper'); g.fill(); g.lineWidth = 2.4; g.strokeStyle = color(c); g.stroke(); }
      else { g.fillStyle = color(c); g.fill(); if (o.ring) { g.lineWidth = 2; g.strokeStyle = color('paper'); g.stroke(); g.beginPath(); g.arc(px, py, r + 4, 0, Math.PI * 2); g.strokeStyle = color(c); g.globalAlpha = .45; g.stroke(); } }
      g.restore();
      if (o.label) this.text(x, y, o.label, o.lc || c, { dx: o.dx != null ? o.dx : 10, dy: o.dy != null ? o.dy : -12, align: o.align || 'left', size: o.size });
    }
    text(x, y, t, c, o) {
      o = o || {}; const g = this.g; g.save(); g.font = (o.bold ? '600 ' : '') + (o.size || 14) + 'px "Plex Arabic", system-ui, sans-serif';
      g.textAlign = o.align || 'left'; g.textBaseline = 'middle'; g.fillStyle = color(c || 'ink');
      let px = this.X(x) + (o.dx || 0), py = this.Y(y) + (o.dy || 0);
      const w = g.measureText(t).width; if (g.textAlign === 'left') px = Math.min(Math.max(px, 4), this.W - w - 4); else if (g.textAlign === 'right') px = Math.max(Math.min(px, this.W - 4), w + 4); else px = Math.min(Math.max(px, w / 2 + 4), this.W - w / 2 - 4);
      py = Math.min(Math.max(py, 10), this.H - 10);
      if (c === 'paper' || o.halo === false) g.fillText(t, px, py); else this._halo(t, px, py); g.restore();
    }
    seg(x1, y1, x2, y2, c, o) {
      o = o || {}; const g = this.g; g.save(); g.strokeStyle = color(c); g.lineWidth = o.w || 2; if (o.dash) g.setLineDash(o.dash);
      const a = [this.X(x1), this.Y(y1)], b = [this.X(x2), this.Y(y2)]; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke();
      if (o.arrow) { const an = Math.atan2(b[1] - a[1], b[0] - a[0]); g.setLineDash([]); g.fillStyle = color(c); g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(b[0] - 11 * Math.cos(an - .4), b[1] - 11 * Math.sin(an - .4)); g.lineTo(b[0] - 11 * Math.cos(an + .4), b[1] - 11 * Math.sin(an + .4)); g.fill(); }
      g.restore();
    }
    line(x1, y1, x2, y2, c, o) { // مستقيم ممتد عبر النافذة
      if (Math.abs(x2 - x1) < 1e-12) return this.vline(x1, c, o);
      const m = (y2 - y1) / (x2 - x1); const f = x => y1 + m * (x - x1); this.seg(this.v.xmin, f(this.v.xmin), this.v.xmax, f(this.v.xmax), c, o);
    }
    vline(x, c, o) { this.seg(x, this.v.ymin, x, this.v.ymax, c, o); }
    hline(y, c, o) { this.seg(this.v.xmin, y, this.v.xmax, y, c, o); }
    band(x1, x2, c, alpha) { const g = this.g; g.save(); g.fillStyle = color(c); g.globalAlpha = alpha || .12; const a = this.X(Math.min(x1, x2)), b = this.X(Math.max(x1, x2)); g.fillRect(a, 0, b - a, this.H); g.restore(); }
    hband(y1, y2, c, alpha) { const g = this.g; g.save(); g.fillStyle = color(c); g.globalAlpha = alpha || .12; const a = this.Y(Math.max(y1, y2)), b = this.Y(Math.min(y1, y2)); g.fillRect(0, a, this.W, b - a); g.restore(); }
    fillUnder(f, gfun, a, b, c, alpha) {
      const g = this.g; g.save(); g.fillStyle = color(c); g.globalAlpha = alpha || .15; g.beginPath(); const n = 200;
      for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n; const p = [this.X(x), this.Y(f(x))]; if (i === 0) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]); }
      for (let i = n; i >= 0; i--) { const x = a + (b - a) * i / n; g.lineTo(this.X(x), this.Y(gfun(x))); }
      g.closePath(); g.fill(); g.restore();
    }
    poly(pts, c, o) { o = o || {}; const g = this.g; g.save(); g.beginPath(); pts.forEach((p, i) => { const x = this.X(p[0]), y = this.Y(p[1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); if (o.close) g.closePath(); if (o.fill) { g.fillStyle = color(o.fill); g.globalAlpha = o.alpha || .15; g.fill(); g.globalAlpha = 1; } g.strokeStyle = color(c); g.lineWidth = o.w || 2; if (o.dash) g.setLineDash(o.dash); g.stroke(); g.restore(); }
    _pos(cx, cy) { const r = this.cv.getBoundingClientRect(); return { x: cx - r.left, y: cy - r.top }; }
    _hit(p) { let best = null, bd = 28; for (const h of this.drags) { const d = Math.hypot(this.X(h.x()) - p.x, this.Y(h.y()) - p.y); if (d < bd) { bd = d; best = h; } } return best; }
    _move(p) { if (!this.active) return; this.active.move(this.wx(p.x), this.wy(p.y)); }
    _bind() {
      const cv = this.cv;
      cv.addEventListener('mousedown', e => { const h = this._hit(this._pos(e.clientX, e.clientY)); if (h) { this.active = h; e.preventDefault(); } });
      window.addEventListener('mousemove', e => { if (this.active) this._move(this._pos(e.clientX, e.clientY)); else { const h = this._hit(this._pos(e.clientX, e.clientY)); cv.style.cursor = h ? 'grab' : 'default'; } });
      window.addEventListener('mouseup', () => { this.active = null; });
      cv.addEventListener('touchstart', e => { const t = e.touches[0]; const h = this._hit(this._pos(t.clientX, t.clientY)); if (h) { this.active = h; e.preventDefault(); } }, { passive: false });
      cv.addEventListener('touchmove', e => { if (!this.active) return; e.preventDefault(); const t = e.touches[0]; this._move(this._pos(t.clientX, t.clientY)); }, { passive: false });
      cv.addEventListener('touchend', () => { this.active = null; });
    }
  }
  function rerenderAll() { PLOTS.forEach(p => p.render()); }
  new MutationObserver(rerenderAll).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  if (window.matchMedia) { const mq = window.matchMedia('(prefers-color-scheme: dark)'); if (mq.addEventListener) mq.addEventListener('change', rerenderAll); }

  /* ---------- أدوات التحكم ---------- */
  function slider(parent, o, on) {
    const id = 'sl' + (++UID); const w = el('div', 'ctl');
    w.innerHTML = '<label for="' + id + '"><span></span><output></output></label><input id="' + id + '" type="range">';
    w.querySelector('label span').innerHTML = o.label;
    const inp = w.querySelector('input'), out = w.querySelector('output');
    inp.min = o.min; inp.max = o.max; inp.step = o.step || 1; inp.value = o.value;
    const show = () => { out.textContent = o.fmt ? o.fmt(+inp.value) : fmt(+inp.value, 3); };
    show(); parent.appendChild(w); math(w);
    inp.addEventListener('input', () => { show(); if (on) on(+inp.value); });
    return { get v() { return +inp.value; }, set v(x) { inp.value = x; show(); }, el: w, inp: inp };
  }
  function seg(parent, o, on) {
    const w = el('div', 'segc'); w.innerHTML = (o.label ? '<div class="lbl"></div>' : '') + '<div class="opts" role="group"></div>';
    if (o.label) w.querySelector('.lbl').innerHTML = o.label;
    const box = w.querySelector('.opts'); let cur = o.value != null ? o.value : o.options[0][0];
    const btns = o.options.map(([val, html]) => { const b = el('button', null, html); b.type = 'button'; b.dataset.v = val; b.setAttribute('aria-pressed', String(val) === String(cur)); b.addEventListener('click', () => { api.v = val; if (on) on(val); }); box.appendChild(b); return b; });
    const api = { get v() { return cur; }, set v(x) { cur = x; btns.forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(x))); }, el: w };
    parent.appendChild(w); math(w); return api;
  }
  function check(parent, label, val, on) {
    const id = 'ck' + (++UID); const w = el('label', 'chk'); w.htmlFor = id;
    w.innerHTML = '<input type="checkbox" id="' + id + '"><span></span>'; w.querySelector('span').innerHTML = label;
    const inp = w.querySelector('input'); inp.checked = !!val; inp.addEventListener('change', () => on && on(inp.checked));
    parent.appendChild(w); math(w); return { get v() { return inp.checked; }, set v(x) { inp.checked = !!x; }, el: w };
  }
  function numIn(parent, label, val, on) {
    const id = 'ni' + (++UID); const w = el('div', 'numin'); w.innerHTML = '<label for="' + id + '"></label><input id="' + id + '" inputmode="decimal">';
    w.querySelector('label').innerHTML = label; const inp = w.querySelector('input'); inp.value = val;
    inp.addEventListener('input', () => { const v = parseNum(inp.value); if (on && v != null) on(v); });
    parent.appendChild(w); math(w); return { get v() { return parseNum(inp.value); }, el: w, inp: inp };
  }
  function select(parent, o, on) {
    const id = 'se' + (++UID); const w = el('div', 'ctl sel'); w.innerHTML = '<label for="' + id + '"><span></span></label><select id="' + id + '"></select>';
    w.querySelector('label span').innerHTML = o.label; const sel = w.querySelector('select');
    o.options.forEach(([v, t]) => { const op = document.createElement('option'); op.value = v; op.textContent = t; sel.appendChild(op); });
    sel.value = o.value; sel.addEventListener('change', () => on && on(sel.value)); parent.appendChild(w); math(w);
    return { get v() { return sel.value; }, set v(x) { sel.value = x; }, el: w };
  }
  function legend(plot, items) {
    let lg = plot.host.querySelector('.legend'); if (!lg) { lg = el('div', 'legend'); plot.host.appendChild(lg); }
    lg.innerHTML = ''; items.forEach(([c, t]) => { const s = el('span'); const i = el('i'); i.style.background = color(c); const m = el('span'); if (/[\u0600-\u06FF]/.test(t)) m.textContent = t; else tex(m, t); s.appendChild(i); s.appendChild(m); lg.appendChild(s); });
  }

  /* ---------- تقييم الإجابات ---------- */
  function normDigits(s) {
    return String(s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/٫/g, '.').replace(/[−–—]/g, '-');
  }
  function prep(src) {
    return normDigits(src).toLowerCase().replace(/\s+/g, '').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/pi/g, 'π')
      .replace(/²/g, '^2').replace(/³/g, '^3').replace(/⁴/g, '^4').replace(/[°%]/g, '').replace(/θ|ث/g, 't').replace(/س/g, 'x').replace(/(\d)x10\^/g, '$1*10^').replace(/−/g, '-');
  }
  function evalExpr(src, vars) {
    let s = prep(src).replace(/[؀-ۿ]/g, '');
    if (!vars) s = s.replace(/,/g, '');
    if (!s) return null;
    s = s.replace(/^(y|[fgh]\(x\)|f\^?-1\(x\)|f⁻¹\(x\))=/, '');
    let i = 0; const V = vars || {};
    const FN = { sqrt: Math.sqrt, log: Math.log10, ln: Math.log, sin: x => Math.sin(x * Math.PI / 180), cos: x => Math.cos(x * Math.PI / 180), tan: x => Math.tan(x * Math.PI / 180), sec: x => 1 / Math.cos(x * Math.PI / 180), csc: x => 1 / Math.sin(x * Math.PI / 180), cot: x => 1 / Math.tan(x * Math.PI / 180), abs: Math.abs };
    const E = () => { let v = T(); while (s[i] === '+' || s[i] === '-') { const op = s[i++]; const r = T(); v = op === '+' ? v + r : v - r; } return v; };
    const T = () => { let v = U(); for (;;) { if (s[i] === '*' || s[i] === '/') { const op = s[i++]; const r = U(); v = op === '*' ? v * r : v / r; } else if (i < s.length && /[0-9.(π√a-z|]/.test(s[i]) && !(s[i] === '|' && inAbs > 0)) { v *= P(); } else break; } return v; };
    const U = () => { if (s[i] === '-') { i++; return -U(); } if (s[i] === '+') { i++; return U(); } return P(); };
    const P = () => { const b = A(); if (s[i] === '^') { i++; return Math.pow(b, U()); } return b; };
    let inAbs = 0;
    const A = () => {
      const c = s[i];
      if (c === '(') { i++; const v = E(); if (s[i] !== ')') throw 0; i++; return v; }
      if (c === '|') { i++; inAbs++; const v = E(); inAbs--; if (s[i] !== '|') throw 0; i++; return Math.abs(v); }
      if (c === 'π') { i++; return Math.PI; }
      if (c === '√') { i++; return Math.sqrt(P()); }
      const m = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/.exec(s.slice(i)); if (m) { i += m[0].length; return parseFloat(m[0]); }
      const f = /^(sqrt|log|ln|sin|cos|tan|sec|csc|cot|abs)/.exec(s.slice(i));
      if (f) { i += f[0].length; let pw = 1; if (s[i] === '^') { i++; const mm = /^(\d+)/.exec(s.slice(i)); if (!mm) throw 0; pw = +mm[1]; i += mm[0].length; } const a = P(); return Math.pow(FN[f[0]](a), pw); }
      if (c === 'e') { i++; return Math.E; }
      if (c in V) { i++; return V[c]; }
      throw 0;
    };
    try { const v = E(); if (i !== s.length || !Number.isFinite(v)) return null; return v; } catch (e) { return null; }
  }
  function sameFn(input, ref, xs) {
    xs = xs || [-2.3, -1.4, -0.7, 0.6, 1.3, 1.9, 2.6, 3.4, 4.7, 5.2, 7.1];
    let n = 0;
    for (const x of xs) {
      const r = evalExpr(ref, { x: x, t: x }); if (r == null) continue;
      const v = evalExpr(input, { x: x, t: x }); if (v == null) return false;
      if (Math.abs(v - r) > 1e-6 + Math.abs(r) * 1e-6) return false; n++;
    }
    return n >= 3;
  }
  function parseNum(s) { return evalExpr(s); }
  function normStr(s) {
    return normDigits(s).toLowerCase().replace(/\s+/g, '').replace(/^(y|[fgh]\(x\)|f\^?-1\(x\)|f⁻¹\(x\))=/, '').replace(/≤|=</g, '<=').replace(/≥|=>/g, '>=').replace(/≠/g, '!=').replace(/∞|infinity|inf/g, '∞')
      .replace(/[×·*]/g, '').replace(/÷/g, '/').replace(/،/g, ',').replace(/س/g, 'x').replace(/ص/g, 'y').replace(/π/g, 'pi').replace(/√/g, 'sqrt').replace(/[.。]$/, '').replace(/\{|\}/g, '');
  }
  function near(a, b, tol) { return Math.abs(a - b) <= tol; }
  function numOf(txt, q) {
    let v = evalExpr(txt); if (v != null || !q.unit) return v;
    const t = String(txt).trim();
    for (let j = t.length - 1; j >= 1; j--) {
      const suf = t.slice(j);
      if (/^[a-zA-Zµμ°Ω]/.test(suf) && /^[a-zA-Zµμ°Ω\/·^²³\d\-\s.]*$/.test(suf)) { v = evalExpr(t.slice(0, j)); if (v != null) return v; }
    }
    return null;
  }
  function checkAnswer(q, raw) {
    const txt = String(raw || '').trim(); if (!txt) return { empty: true };
    if (q.acc && q.acc.some(a => normStr(a) === normStr(txt))) return { ok: true };
    if (q.fx) { if (sameFn(txt, q.fx, q.xs)) return { ok: true }; if (q.mis) for (const m of q.mis) { if (m.fx && sameFn(txt, m.fx, q.xs)) return { ok: false, msg: m.msg }; } return { ok: false }; }
    if (q.set) {
      const parts = normDigits(txt).split(/[,،;؛و]|\s+و\s+/).map(p => p.trim()).filter(Boolean).map(evalExpr);
      if (parts.some(p => p == null)) return { ok: false };
      const want = q.set.slice(); const tol = q.tol != null ? q.tol : 0.02;
      if (parts.length !== want.length) return { ok: false, count: true };
      const used = new Array(want.length).fill(false);
      for (const p of parts) { const k = want.findIndex((w, j) => !used[j] && near(p, w, tol + Math.abs(w) * 0.001)); if (k < 0) return { ok: false }; used[k] = true; }
      return { ok: true };
    }
    if (q.num != null) {
      const v = numOf(txt, q); if (v == null) return { ok: false, parse: true };
      const tol = q.tol != null ? q.tol : q.rtol != null ? Math.abs(q.num) * q.rtol : (q.num !== 0 && Math.abs(q.num) < 0.05 ? Math.abs(q.num) * 0.01 : 0.011 + Math.abs(q.num) * 0.002);
      if (near(v, q.num, tol)) return { ok: true };
      if (q.mis) for (const m of q.mis) { if (m.num != null && near(v, m.num, tol)) return { ok: false, msg: m.msg }; }
      return { ok: false };
    }
    if (q.mis) for (const m of q.mis) { if (m.acc && m.acc.some(a => normStr(a) === normStr(txt))) return { ok: false, msg: m.msg }; }
    return { ok: false };
  }

  /* ---------- الأسئلة ---------- */
  const TAGS = { mcq: 'اختيار من متعدد', short: 'إجابة قصيرة', app: 'تطبيق عملي', order: 'ترتيب خطوات', tf: 'صواب أم خطأ', multi: W('اختر كل الإجابات الصحيحة'), match: 'مطابقة', fill: W('أكمل الفراغات'), classify: 'تصنيف', point: 'حدّد على الرسم', error: W('اكتشف الخطأ') };
  const LET = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح'];
  function seedOf(s) { let v = 7; for (const ch of String(s)) v = (v * 31 + ch.charCodeAt(0)) % 100003; return v; }
  function shuffleOrder(n, seed) {
    let t = (seed >>> 0) + 0x6D2B79F5; const rnd = () => { t = (t + 0x6D2B79F5) >>> 0; let r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; };
    const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    if (a.every((v, i) => v === i)) a.push(a.shift()); return a;
  }

  function buildQ(q, idx, opt) {
    opt = opt || {};
    const box = el('div', 'q' + (opt.inline ? ' inline' : '')); box.id = opt.id || ('q' + idx);
    const tag = opt.inline ? W('تحقق من فهمك') : ('السؤال ' + (idx + 1) + ' · ' + (TAGS[q.t] || ''));
    box.innerHTML = '<span class="tag t-' + q.t + (q.t === 'app' ? ' app' : '') + '"></span><div class="qt"></div><div class="area"></div>' +
      '<div class="fb" hidden role="status" aria-live="polite"><div class="h"></div><div class="msg"></div><div class="hint" hidden></div><div class="btns"></div></div>';
    box.querySelector('.tag').textContent = tag; box.querySelector('.qt').innerHTML = q.q;
    const area = box.querySelector('.area'), fb = box.querySelector('.fb');
    let tries = 0, solved = false, chosen = null, order = null;
    const finish = (ok) => { if (opt.onResult) opt.onResult(idx, ok, tries); };

    function showFb(ok, msg) {
      fb.hidden = false; fb.className = 'fb ' + (ok ? 'ok' : 'bad');
      fb.querySelector('.h').textContent = ok ? '✓ إجابة صحيحة' : '✗ إجابة غير صحيحة';
      if (LIVELY) { const pr = el('span', 'praise', pick(ok ? PR_OK : PR_BAD)); fb.querySelector('.h').appendChild(pr); if (ok) setTimeout(() => burstAt(box, fb), 30); }
      const m = fb.querySelector('.msg'); m.innerHTML = ok ? (q.why || '') : (msg || q.wrong || W('راجع خطوات الحل، فهناك خطوة تحتاج إلى تدقيق.'));
      const h = fb.querySelector('.hint'); const b = fb.querySelector('.btns'); b.innerHTML = '';
      if (ok) { h.hidden = true; }
      else {
        h.hidden = true; h.innerHTML = '<b>تلميح:</b> ' + (q.hint || W('ارجع إلى المفهوم الأساسي في الشرح.'));
        const hb = el('button', 'btn s', W('اعرض التلميح')); hb.type = 'button'; hb.addEventListener('click', () => { h.hidden = false; hb.remove(); math(h); }); b.appendChild(hb);
        const rb = el('button', 'btn s p', W('حاول مجددًا')); rb.type = 'button'; rb.addEventListener('click', reset); b.appendChild(rb);
        if (tries >= 2 && q.why) { const sb = el('button', 'btn s', W('اعرض الحل')); sb.type = 'button'; sb.addEventListener('click', () => { m.innerHTML = '<b>الحل:</b> ' + q.why; math(m); sb.remove(); }); b.appendChild(sb); }
        if (tries === 1 && q.hint) { /* التلميح متاح بالزر */ }
      }
      math(fb);
    }
    let resetFn = null;
    const notice = (t) => { fb.hidden = false; fb.className = 'fb bad'; fb.querySelector('.h').textContent = t; fb.querySelector('.msg').textContent = ''; fb.querySelector('.btns').innerHTML = ''; fb.querySelector('.hint').hidden = true; };
    const checkBtn = (label, fn) => { const cb = el('button', 'btn p', label); cb.type = 'button'; const bt = el('div', 'btns'); bt.appendChild(cb); area.appendChild(bt); cb.addEventListener('click', () => { if (!solved) fn(cb); }); return cb; };
    const win = (cb) => { solved = true; cb.disabled = true; showFb(true); finish(true); };
    function reset() { fb.hidden = true; if (resetFn) { resetFn(); return; } if (q.t === 'mcq' || q.t === 'tf') { $$('.opt', area).forEach(o => { o.classList.remove('wrong'); o.setAttribute('aria-checked', 'false'); }); chosen = null; } else if (q.t === 'order') { /* يبقى الترتيب */ } else { const i = $('input', area); if (i) { i.value = ''; i.focus(); } } }

    if (q.t === 'mcq' || q.t === 'tf') {
      const opts = q.t === 'tf' ? ['صواب', 'خطأ'] : q.o;
      const wrap = el('div', 'opts'); wrap.setAttribute('role', 'radiogroup');
      const letters = ['أ', 'ب', 'ج', 'د', 'هـ'];
      let seed = 7; for (const ch of String(q.q)) seed = (seed * 31 + ch.charCodeAt(0)) % 100003;
      const order = q.t === 'tf' ? [0, 1] : shuffleOrder(opts.length, seed + idx * 17);
      const btnsByK = [];
      order.forEach((k, pos) => {
        const o = opts[k];
        const b = el('button', 'opt'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false'); b.dataset.k = k;
        b.innerHTML = '<span class="l">' + letters[pos] + '</span><span class="tx"></span>'; b.querySelector('.tx').innerHTML = o;
        b.addEventListener('click', () => { if (solved) return; $$('.opt', wrap).forEach(x => x.setAttribute('aria-checked', 'false')); b.setAttribute('aria-checked', 'true'); chosen = k; });
        wrap.appendChild(b); btnsByK[k] = b;
      });
      box._optByK = btnsByK;
      area.appendChild(wrap);
      const cb = el('button', 'btn p', W('تحقق من إجابتي')); cb.type = 'button'; const bt = el('div', 'btns'); bt.appendChild(cb); area.appendChild(bt);
      cb.addEventListener('click', () => {
        if (solved) return; if (chosen == null) { fb.hidden = false; fb.className = 'fb bad'; fb.querySelector('.h').textContent = W('اختر إجابة أولًا'); fb.querySelector('.msg').textContent = ''; fb.querySelector('.btns').innerHTML = ''; fb.querySelector('.hint').hidden = true; return; }
        tries++; const ans = q.t === 'tf' ? (q.a ? 0 : 1) : q.a; const ok = chosen === ans; const btn = btnsByK[chosen];
        if (ok) { solved = true; btn.classList.add('good'); cb.disabled = true; showFb(true); finish(true); }
        else { btn.classList.add('wrong'); showFb(false, q.fb && q.fb[chosen]); }
      });
    } else if (q.t === 'order') {
      const perm = shuffleOrder(q.items.length, idx + 3); order = perm.slice();
      const ol = el('ol', 'ord');
      const draw = () => {
        ol.innerHTML = '';
        order.forEach((k, pos) => {
          const li = el('li'); li.innerHTML = '<span class="tx"></span><button type="button" aria-label="انقل لأعلى">▲</button><button type="button" aria-label="انقل لأسفل">▼</button>';
          li.querySelector('.tx').innerHTML = q.items[k]; const [up, dn] = $$('button', li);
          up.disabled = pos === 0 || solved; dn.disabled = pos === order.length - 1 || solved;
          up.addEventListener('click', () => { [order[pos - 1], order[pos]] = [order[pos], order[pos - 1]]; draw(); fb.hidden = true; });
          dn.addEventListener('click', () => { [order[pos + 1], order[pos]] = [order[pos], order[pos + 1]]; draw(); fb.hidden = true; });
          ol.appendChild(li);
        });
        math(ol);
      };
      draw(); area.appendChild(ol);
      const cb = el('button', 'btn p', W('تحقق من الترتيب')); cb.type = 'button'; const bt = el('div', 'btns'); bt.appendChild(cb); area.appendChild(bt);
      cb.addEventListener('click', () => { if (solved) return; tries++; const ok = order.every((k, i) => k === i); if (ok) { solved = true; ol.classList.add('good'); cb.disabled = true; draw(); showFb(true); finish(true); } else { const firstBad = order.findIndex((k, i) => k !== i); showFb(false, 'الخطوة رقم ' + (firstBad + 1) + ' ليست في مكانها الصحيح.'); } });
      box._order = order; box._setOrder = (o) => { order.splice(0, order.length, ...o); draw(); };
    } else if (q.t === 'multi') {
      const order = shuffleOrder(q.o.length, seedOf(q.q) + idx * 17); const sel = new Set(); const btns = [];
      const wrap = el('div', 'opts'); wrap.setAttribute('role', 'group');
      order.forEach((k) => {
        const b = el('button', 'opt'); b.type = 'button'; b.setAttribute('role', 'checkbox'); b.setAttribute('aria-checked', 'false');
        b.innerHTML = '<span class="l sq"></span><span class="tx"></span>'; b.querySelector('.tx').innerHTML = q.o[k];
        b.addEventListener('click', () => { if (solved) return; if (sel.has(k)) sel.delete(k); else sel.add(k); b.setAttribute('aria-checked', String(sel.has(k))); b.classList.remove('wrong'); });
        wrap.appendChild(b); btns[k] = b;
      });
      box._optByK = btns; area.appendChild(wrap);
      checkBtn(W('تحقق من إجابتي'), cb => {
        if (!sel.size) return notice(W('اختر إجابة واحدة على الأقل'));
        tries++; const A = new Set(q.a); const miss = q.a.filter(k => !sel.has(k)).length; const extra = [...sel].filter(k => !A.has(k));
        if (!miss && !extra.length) { q.a.forEach(k => btns[k].classList.add('good')); win(cb); }
        else { extra.forEach(k => btns[k].classList.add('wrong')); showFb(false, (extra.length ? 'اخترت ' + extra.length + ' إجابة غير صحيحة (مُعلَّمة بالأحمر). ' : '') + (miss ? 'وما زالت هناك ' + miss + ' إجابة صحيحة لم تخترها.' : '')); }
      });
      resetFn = () => btns.forEach(b => b.classList.remove('wrong'));
    } else if (q.t === 'match') {
      const ans = q.a || q.l.map((_, i) => i); const order = shuffleOrder(q.r.length, seedOf(q.q) + idx * 13);
      const pos = []; order.forEach((k, p) => { pos[k] = p; });
      const right = el('div', 'mright'); order.forEach((k, p) => { const d = el('div', 'mr'); d.innerHTML = '<span class="l">' + LET[p] + '</span><span class="tx"></span>'; d.querySelector('.tx').innerHTML = q.r[k]; right.appendChild(d); });
      const rows = el('div', 'mrows'); const sels = [];
      q.l.forEach((lt, i) => {
        const row = el('div', 'mrow'); row.innerHTML = '<div class="ml"></div><select aria-label="اختر الحرف المطابق"><option value="">' + W('اختر') + '</option></select>';
        row.querySelector('.ml').innerHTML = lt; const sl = row.querySelector('select');
        order.forEach((k, p) => { const op = document.createElement('option'); op.value = k; op.textContent = LET[p]; sl.appendChild(op); });
        sl.addEventListener('change', () => row.classList.remove('wrong')); rows.appendChild(row); sels.push(sl);
      });
      const mt = el('div', 'mt'); mt.appendChild(rows); mt.appendChild(right); area.appendChild(mt);
      box._match = (vals) => vals.forEach((v, i) => { sels[i].value = v; });
      checkBtn(W('تحقق من المطابقة'), cb => {
        if (sels.some(s2 => s2.value === '')) return notice(W('اختر حرفًا لكل عنصر أولًا'));
        tries++; let bad = 0; sels.forEach((s2, i) => { const ok = +s2.value === ans[i]; s2.parentNode.classList.toggle('wrong', !ok); s2.parentNode.classList.toggle('good', ok); if (!ok) bad++; });
        if (!bad) { sels.forEach(s2 => { s2.disabled = true; }); win(cb); } else showFb(false, bad + ' من ' + sels.length + ' غير متطابقة (مُعلَّمة بالأحمر).');
      });
      void pos; resetFn = () => sels.forEach(s2 => s2.parentNode.classList.remove('wrong'));
    } else if (q.t === 'fill') {
      const p = el('div', 'fill'); p.innerHTML = q.text.replace(/\[\[(\d+)\]\]/g, (m0, i) => '<span class="blank" data-i="' + i + '"></span>');
      const ctrls = [];
      $$('.blank', p).forEach(sp => {
        const b = q.b[+sp.dataset.i]; let c;
        if (b.o) { c = document.createElement('select'); c.innerHTML = '<option value="">…</option>'; b.o.forEach((t, k) => { const op = document.createElement('option'); op.value = k; op.textContent = t; c.appendChild(op); }); }
        else { c = document.createElement('input'); c.autocomplete = 'off'; c.spellcheck = false; c.placeholder = '؟'; if (b.num != null && !b.acc) c.inputMode = 'decimal'; c.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); btn.click(); } }); }
        c.setAttribute('aria-label', 'الفراغ ' + (+sp.dataset.i + 1)); c.addEventListener('input', () => sp.classList.remove('wrong')); c.addEventListener('change', () => sp.classList.remove('wrong'));
        sp.appendChild(c); ctrls[+sp.dataset.i] = c;
      });
      area.appendChild(p);
      box._fill = (vals) => vals.forEach((v, i) => { ctrls[i].value = v; });
      const btn = checkBtn(W('تحقق'), cb => {
        if (ctrls.some(c => c.value === '')) return notice(W('أكمل كل الفراغات أولًا'));
        tries++; let bad = 0;
        ctrls.forEach((c, i) => { const b = q.b[i]; const ok = b.o ? +c.value === b.a : checkAnswer(b, c.value).ok; c.parentNode.classList.toggle('wrong', !ok); c.parentNode.classList.toggle('good', ok); if (!ok) bad++; });
        if (!bad) { ctrls.forEach(c => { c.disabled = true; }); win(cb); } else showFb(false, (bad === 1 ? 'فراغ واحد' : bad + ' فراغات') + ' غير صحيحة (مُعلَّمة بالأحمر).');
      });
      resetFn = () => { const w = $$('.blank.wrong', p); w.forEach(x => x.classList.remove('wrong')); const c = w.length ? $('input,select', w[0]) : null; if (c) c.focus(); };
    } else if (q.t === 'classify') {
      const order = shuffleOrder(q.items.length, seedOf(q.q) + idx * 11); const pick = []; const rows = [];
      const list = el('div', 'cls');
      order.forEach(k => {
        const row = el('div', 'crow'); row.innerHTML = '<div class="ci"></div><div class="copts" role="radiogroup"></div>'; row.querySelector('.ci').innerHTML = q.items[k][0];
        const og = row.querySelector('.copts');
        q.c.forEach((ct, ci) => { const b = el('button', null, ct); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => { if (solved) return; pick[k] = ci; $$('button', og).forEach(x => x.setAttribute('aria-pressed', String(x === b))); row.classList.remove('wrong'); }); og.appendChild(b); });
        list.appendChild(row); rows[k] = row;
      });
      area.appendChild(list);
      box._classify = (vals) => vals.forEach((v, k) => { pick[k] = v; $$('.copts button', rows[k]).forEach((x, ci) => x.setAttribute('aria-pressed', String(ci === v))); });
      checkBtn(W('تحقق من التصنيف'), cb => {
        if (q.items.some((_, k) => pick[k] == null)) return notice(W('صنّف كل العناصر أولًا'));
        tries++; let bad = 0; q.items.forEach((it, k) => { const ok = pick[k] === it[1]; rows[k].classList.toggle('wrong', !ok); rows[k].classList.toggle('good', ok); if (!ok) bad++; });
        if (!bad) win(cb); else showFb(false, bad + ' من ' + q.items.length + ' في غير مكانها الصحيح (مُعلَّمة بالأحمر).');
      });
      resetFn = () => rows.forEach(r2 => r2 && r2.classList.remove('wrong'));
    } else if (q.t === 'point') {
      const v = q.view || [-6, 6, -6, 6]; const fig = el('div', 'fig qfig'); area.appendChild(fig);
      const P = new Plot(fig, { xmin: v[0], xmax: v[1], ymin: v[2], ymax: v[3], equal: q.equal !== false, xlab: q.xlab || 'x', ylab: q.ylab || 'y', xstep: q.xstep || null, ystep: q.ystep || null });
      let mark = null; const snap = q.snap || 0.5;
      const rd = el('div', 'qpt'); rd.innerHTML = (FEM ? 'اضغطي على الرسم لتضعي النقطة، أو اكتبي إحداثييها: ' : 'اضغط على الرسم لتضع النقطة، أو اكتب إحداثييها: ') + '<label>x = <input inputmode="decimal" aria-label="الإحداثي x"></label> <label>y = <input inputmode="decimal" aria-label="الإحداثي y"></label>';
      area.appendChild(rd); const [ix, iy] = $$('input', rd);
      const place = (x, y) => { mark = [x, y]; ix.value = fmt(x, 2); iy.value = fmt(y, 2); P.render(); };
      const sync = () => { const x = evalExpr(ix.value), y = evalExpr(iy.value); if (x != null && y != null) { mark = [x, y]; P.render(); } };
      ix.addEventListener('input', sync); iy.addEventListener('input', sync);
      P.draw = p => {
        (q.curves || []).forEach((c, i) => p.fn(x => evalExpr(c, { x: x }), i ? 'c3' : 'c1', { w: 2.6 }));
        (q.params || []).forEach((c, i) => p.param(t => evalExpr(c[0], { t: t }), t => evalExpr(c[1], { t: t }), c[2], c[3], i ? 'c3' : 'c1', { w: 2.6 }));
        (q.segs || []).forEach(s2 => p.seg(s2[0], s2[1], s2[2], s2[3], 'c3', { w: 2.6, arrow: !!s2[4] }));
        (q.pts || []).forEach(pp => p.pt(pp[0], pp[1], 'c1', { r: 5, label: pp[2] || null }));
        (q.holes || []).forEach(pp => p.pt(pp[0], pp[1], 'c1', { r: 5.5, hollow: true }));
        if (mark) p.pt(mark[0], mark[1], solved ? 'ok' : 'c2', { r: 7, ring: true, label: '(' + fmt(mark[0], 2) + ', ' + fmt(mark[1], 2) + ')' });
      };
      P.cv.addEventListener('click', e => { if (solved) return; const r = P.cv.getBoundingClientRect(); const sx = q.snapx || snap, sy = q.snapy || snap; const x = Math.round(P.wx(e.clientX - r.left) / sx) * sx, y = Math.round(P.wy(e.clientY - r.top) / sy) * sy; place(x, y); });
      box._place = place;
      checkBtn(W('تحقق من موضع النقطة'), cb => {
        if (!mark) return notice(W('ضع النقطة على الرسم أولًا'));
        tries++; const d = Math.hypot(mark[0] - q.target[0], mark[1] - q.target[1]);
        const inTol = q.tolx != null ? (Math.abs(mark[0] - q.target[0]) <= q.tolx && Math.abs(mark[1] - q.target[1]) <= q.toly) : d <= (q.tol || 0.3);
        if (inTol) { ix.disabled = iy.disabled = true; win(cb); P.render(); }
        else showFb(false, 'النقطة التي اخترتها \\((' + fmt(mark[0], 2) + ', ' + fmt(mark[1], 2) + ')\\) ليست في الموضع المطلوب.');
      });
      resetFn = () => { mark = null; ix.value = ''; iy.value = ''; P.render(); };
    } else if (q.t === 'error') {
      const wrap = el('div', 'opts errs'); let ch = null; const btns = [];
      q.steps.forEach((st, k) => { const b = el('button', 'opt'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false'); b.innerHTML = '<span class="l">' + (k + 1) + '</span><span class="tx"></span>'; b.querySelector('.tx').innerHTML = st; b.addEventListener('click', () => { if (solved) return; btns.forEach(x => x.setAttribute('aria-checked', 'false')); b.setAttribute('aria-checked', 'true'); ch = k; }); wrap.appendChild(b); btns.push(b); });
      box._optByK = btns; area.appendChild(wrap);
      checkBtn('هذه الخطوة فيها الخطأ', cb => {
        if (ch == null) return notice(W('اضغط على الخطوة التي تظن أن فيها الخطأ'));
        tries++; if (ch === q.bad) { btns[ch].classList.add('wrong'); btns[ch].classList.add('found'); win(cb); } else { btns[ch].classList.add('good'); showFb(false, (q.fb && q.fb[ch]) || 'الخطوة ' + (ch + 1) + ' صحيحة؛ ابحث في خطوة أخرى.'); }
      });
      resetFn = () => { btns.forEach(b => { b.classList.remove('good'); b.setAttribute('aria-checked', 'false'); }); ch = null; };
    } else {
      const w = el('div', 'ain'); const id = 'in' + (++UID) + '_' + idx;
      w.innerHTML = '<input id="' + id + '" autocomplete="off" spellcheck="false" aria-label="إجابتك">' + (q.unit ? '<span class="unit"></span>' : '') + '<button type="button" class="btn p">' + W('تحقق') + '</button>';
      const inp = $('input', w); inp.placeholder = q.ph || (q.set ? W('افصل بين الإجابات بفاصلة') : W('اكتب إجابتك')); if (q.num != null && !q.acc) inp.inputMode = 'decimal';
      if (q.unit) w.querySelector('.unit').textContent = q.unit;
      area.appendChild(w);
      if (q.note) { const n = el('div', 'score', q.note); area.appendChild(n); }
      const go = () => {
        if (solved) return; const r = checkAnswer(q, inp.value);
        if (r.empty) { fb.hidden = false; fb.className = 'fb bad'; fb.querySelector('.h').textContent = W('اكتب إجابتك أولًا'); fb.querySelector('.msg').textContent = ''; fb.querySelector('.btns').innerHTML = ''; fb.querySelector('.hint').hidden = true; return; }
        tries++;
        if (r.ok) { solved = true; inp.readOnly = true; $('button', w).disabled = true; showFb(true); finish(true); }
        else showFb(false, r.msg || (r.parse ? W('لم أتمكن من قراءة الإجابة؛ اكتبها عددًا أو كسرًا مثل 3/4 أو 2.5.') : r.count ? 'عدد الحلول الذي كتبته غير صحيح.' : null));
      };
      $('button', w).addEventListener('click', go); inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); go(); } });
    }
    box._q = q; return box;
  }

  function initQuiz() {
    const root = $('#quiz-root'); const L = window.LESSON || {}; const Q = window.QUIZ || [];
    if (root && Q.length) {
      const key = (L.store || ('m31:' + L.id)) + ':best'; const st = { done: [], first: [] };
      const head = el('div', 'qhead', '<div class="prog" aria-hidden="true"><i></i></div><div class="score" aria-live="polite"></div><button type="button" class="btn s">' + (FEM ? 'أعيدي الاختبار' : 'أعد الاختبار') + '</button>');
      const list = el('div', 'quiz');
      const res = el('div', 'card result', '<div>نتيجتك: الإجابات الصحيحة من أول محاولة</div><div class="big"></div><p class="rm"></p>'); res.hidden = true;
      root.appendChild(head); root.appendChild(list); root.appendChild(res);
      const upd = () => {
        $('.prog i', head).style.width = (st.done.length / Q.length * 100) + '%';
        $('.score', head).textContent = 'أجبت إجابة صحيحة عن ' + st.done.length + ' من ' + Q.length + ' · من أول محاولة: ' + st.first.length;
        res.hidden = st.done.length < Q.length; $('.big', res).textContent = st.first.length + ' / ' + Q.length;
        $('.rm', res).textContent = st.first.length === Q.length ? W('ممتاز! أتقنت أهداف هذا الدرس.') : st.first.length >= Q.length * 0.7 ? W('أداء جيد جدًا؛ راجع الأسئلة التي احتجت فيها إلى أكثر من محاولة.') : W('ارجع إلى الشرح والنشاط التفاعلي، ثم أعد الاختبار.');
        if (st.first.length > store.get(key, 0)) store.set(key, st.first.length);
        if (LIVELY && st.done.length === Q.length && !st.cel) {
          st.cel = true; store.set(key.replace(/:best$/, ':done'), 1);
          const k = starsOf(st.first.length, Q.length, true), tier = ['', 'برونزي', 'فضي', 'ذهبي'][k];
          let bx = $('.badge', res); if (!bx) { bx = el('div', 'badge'); res.insertBefore(bx, res.firstChild); }
          bx.innerHTML = '<div class="stars-big" aria-label="' + k + ' من 3 نجوم">' + starStr(k) + '</div><div class="medal t' + k + '"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 4h10l6 18h-10zM44 4H34l-6 18h10z" fill="#8b6ee8"/><circle cx="32" cy="40" r="19" fill="currentColor"/><circle cx="32" cy="40" r="13" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.5"/><path d="M32 30l3 6.5 7 .8-5.2 4.8 1.4 7-6.2-3.6-6.2 3.6 1.4-7-5.2-4.8 7-.8z" fill="#fff"/></svg></div><b class="bname"></b><small>وسام ' + tier + '</small>';
          $('.bname', bx).textContent = L.badge || 'وسام الدرس';
          if (k >= 2) setTimeout(confetti, 250); else burstAt(res, bx);
        }
      };
      const build = () => {
        list.innerHTML = ''; st.done = []; st.first = []; st.cel = false; const ob = $('.badge', res); if (ob) ob.remove();
        Q.forEach((q, i) => list.appendChild(buildQ(q, i, { onResult: (k, ok, tries) => { if (ok && st.done.indexOf(k) < 0) { st.done.push(k); if (tries === 1) st.first.push(k); } upd(); } })));
        math(list); upd();
      };
      $('button', head).addEventListener('click', () => { build(); root.scrollIntoView(); });
      build();
    }
    const C = window.CHECKS || {};
    $$('[data-check]').forEach(ph => { const q = C[ph.dataset.check]; if (q) { ph.replaceWith(buildQ(q, 0, { inline: true, id: 'chk-' + ph.dataset.check })); } });
  }

  /* ---------- الأمثلة المحلولة والمفردات والتنقل ---------- */
  function initExamples() {
    $$('.ex').forEach(ex => {
      const items = $$('.sol li', ex), ans = $('.ans', ex); let k = 0;
      const nb = $('.next', ex), ab = $('.all', ex); if (!nb) return;
      const upd = () => { items.forEach((li, i) => { li.hidden = i >= k; }); const done = k >= items.length; if (ans) ans.hidden = !done; nb.disabled = done; ab.disabled = done; nb.textContent = k === 0 ? W('ابدأ الحل خطوة بخطوة') : done ? 'اكتمل الحل' : 'الخطوة التالية (' + (k + 1) + ' من ' + items.length + ')'; };
      nb.addEventListener('click', () => { k = Math.min(items.length, k + 1); upd(); }); ab.addEventListener('click', () => { k = items.length; upd(); }); upd();
    });
    $$('.term').forEach(t => t.addEventListener('click', () => t.setAttribute('aria-expanded', t.getAttribute('aria-expanded') === 'true' ? 'false' : 'true')));
    const links = $$('.sec a'); if (links.length && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => { es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); } }); }, { rootMargin: '-40% 0px -55% 0px' });
      links.forEach(a => { const s = document.getElementById(a.getAttribute('href').slice(1)); if (s) io.observe(s); });
    }
  }
  function initIndex() {
    $$('[data-stars]').forEach(p => { const id = p.dataset.stars, n = +p.dataset.n || 1, k = starsOf(store.get(id + ':best', 0), n, store.get(id + ':done', 0)); p.textContent = starStr(k); p.classList.toggle('has', k > 0); p.setAttribute('aria-label', k + ' من 3 نجوم'); });
    const J = $('[data-journey]'); if (J) {
      let tot = 0, nd = 0; const st = $$('[data-st]', J);
      st.forEach(li => { const id = li.dataset.st, n = +li.dataset.n || 1, k = starsOf(store.get(id + ':best', 0), n, store.get(id + ':done', 0)); tot += k; if (k) nd++; li.classList.toggle('done', k > 0); const s2 = $('.js', li); if (s2) s2.textContent = k ? starStr(k) : ''; });
      const nxt = st.find(li => !li.classList.contains('done')); if (nxt) nxt.classList.add('next');
      const max = st.length * 3, lv = tot === 0 ? ['ابدئي رحلتك من الدرس الأول 🌱', 0] : tot < 10 ? ['مستكشفة 🔍', 1] : tot < 20 ? ['باحثة 🧪', 2] : tot < 30 ? ['مخترعة 💡', 3] : tot < max ? ['عالِمة 🔬', 4] : ['عالِمة متألقة 🌟', 5];
      const T = $('[data-total]'); if (T) T.textContent = tot + ' / ' + max;
      const Lv = $('[data-level]'); if (Lv) Lv.textContent = lv[0];
      const B = $('[data-jbar]'); if (B) B.style.width = (tot / max * 100) + '%';
      const D = $('[data-ndone]'); if (D) D.textContent = nd;
    }
    $$('[data-prog]').forEach(p => { const id = p.dataset.prog; const n = +p.dataset.n || 1; const b = store.get((id.indexOf(':') > 0 ? id : 'm31:' + id) + ':best', 0); p.querySelector('i').style.width = Math.min(100, b / n * 100) + '%'; if (b) p.title = 'أفضل نتيجة: ' + b + ' من ' + n; });
  }

  function initLively() {
    const lesson = !!$('#quiz-root');
    if (lesson) {
      const rp = el('div', 'rprog'); rp.setAttribute('aria-hidden', 'true'); rp.innerHTML = '<i></i>'; document.body.appendChild(rp);
      const upd = () => { const h = document.documentElement.scrollHeight - innerHeight; rp.firstChild.style.width = (h > 0 ? Math.min(100, scrollY / h * 100) : 0) + '%'; };
      addEventListener('scroll', upd, { passive: true }); upd();
      const bb = el('button', 'breath-btn', '🌿 <span>استراحة دقيقة</span>'); bb.type = 'button'; bb.setAttribute('aria-label', 'استراحة تنفّس لمدة دقيقة'); document.body.appendChild(bb);
      bb.addEventListener('click', breathe);
    }
    $$('.flip').forEach(f => f.addEventListener('click', () => { const o = f.getAttribute('aria-pressed') === 'true'; f.setAttribute('aria-pressed', String(!o)); if (!o) burstAt(f.parentNode, f); }));
  }
  function breathe() {
    const ov = el('div', 'breath'); ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', 'استراحة تنفّس');
    ov.innerHTML = '<div class="bx"><div class="orb"><span></span></div><p class="say">شهيق هادئ من الأنف…</p><p class="cnt"></p><p class="tip">أرخي كتفيكِ، وانظري بعيدًا عن الشاشة.</p><button type="button" class="btn p">عودة إلى الدرس</button></div>';
    document.body.appendChild(ov); const say = $('.say', ov), cnt = $('.cnt', ov); let t = 60, ph = 0;
    const close = () => { clearInterval(iv); ov.remove(); };
    const iv = setInterval(() => { t--; if (t % 4 === 0) { ph = 1 - ph; say.textContent = ph ? 'زفير بطيء… كأنكِ تطفئين شمعة' : 'شهيق هادئ من الأنف…'; } cnt.textContent = t > 0 ? t + ' ثانية' : ''; if (t <= 0) { clearInterval(iv); say.textContent = 'أحسنتِ! عودي الآن بنشاط وتركيز 💪'; $('.orb', ov).classList.add('end'); } }, 1000);
    cnt.textContent = t + ' ثانية'; $('button', ov).addEventListener('click', close); ov.addEventListener('keydown', e => { if (e.key === 'Escape') close(); }); $('button', ov).focus();
  }
  function layout(root) {
    const lab = el('div', 'lab'); const side = el('div', 'lab-side'); const ctl = el('div', 'lab-ctl'); const out = el('div', 'lab-out'); out.setAttribute('aria-live', 'polite');
    const fig = el('div', 'fig'); side.appendChild(ctl); side.appendChild(out); lab.appendChild(side); lab.appendChild(fig); root.appendChild(lab);
    return { ctl, out, fig, lab, side };
  }
  function v3(opt) { // إسقاط ثلاثي الأبعاد بسيط على مستوى الرسم
    const o = Object.assign({ phi: -35, elev: 22 }, opt || {});
    const pr = (x, y, z) => { const f = o.phi * Math.PI / 180, e = o.elev * Math.PI / 180; const u = -x * Math.sin(f) + y * Math.cos(f), d = x * Math.cos(f) + y * Math.sin(f); return [u, z * Math.cos(e) - d * Math.sin(e)]; };
    return {
      o, pr,
      seg(p, a, b, c, op) { const A = pr(...a), B = pr(...b); p.seg(A[0], A[1], B[0], B[1], c, op); },
      pt(p, a, c, op) { const A = pr(...a); p.pt(A[0], A[1], c, op); },
      text(p, a, t, c, op) { const A = pr(...a); p.text(A[0], A[1], t, c, op); },
      axes(p, L) { [[[L, 0, 0], 'x'], [[0, L, 0], 'y'], [[0, 0, L], 'z']].forEach(([e, n]) => { this.seg(p, [0, 0, 0].map((_, i) => -e[i] * 0.55), e, 'axis', { w: 1.4, arrow: true }); this.text(p, e.map(v => v * 1.08), n, 'axis', { align: 'center', size: 15 }); });
        for (let i = -Math.floor(L * 0.55); i <= L; i++) { if (!i) continue; this.seg(p, [i, -0.12, 0], [i, 0.12, 0], 'axis', { w: 1 }); this.seg(p, [-0.12, i, 0], [0.12, i, 0], 'axis', { w: 1 }); this.seg(p, [0, -0.12, i], [0, 0.12, i], 'axis', { w: 1 }); } },
      box(p, a, c) { const [x, y, z] = a; this.seg(p, [0, 0, 0], [x, 0, 0], c, { dash: [3, 4], w: 1.3 }); this.seg(p, [x, 0, 0], [x, y, 0], c, { dash: [3, 4], w: 1.3 }); this.seg(p, [x, y, 0], [x, y, z], c, { dash: [3, 4], w: 1.3 }); },
      grid(p, L) { for (let i = -Math.floor(L * 0.55); i <= L; i++) { this.seg(p, [i, -L * 0.55, 0], [i, L, 0], 'grid', { w: 1 }); this.seg(p, [-L * 0.55, i, 0], [L, i, 0], 'grid', { w: 1 }); } }
    };
  }
  function polarGrid(p, R, step) { // شبكة قطبية: دوائر وأشعة
    for (let r = 1; r <= R; r++) p.param(t => r * Math.cos(t), t => r * Math.sin(t), 0, 2 * Math.PI, 'grid2', { w: 1 });
    for (let d = 0; d < 360; d += (step || 30)) { const a = d * Math.PI / 180; p.seg(0, 0, R * Math.cos(a), R * Math.sin(a), 'grid2', { w: 1 }); p.text(R * 1.08 * Math.cos(a), R * 1.08 * Math.sin(a), d + '°', 'mute', { align: 'center', size: 11 }); }
    p.seg(0, 0, R + 0.4, 0, 'axis', { w: 1.8, arrow: true });
    for (let r = 1; r <= R; r++) p.text(r, 0, String(r), 'mute', { dy: 10, align: 'center', size: 11 });
  }
  const SVGNS = 'http://www.w3.org/2000/svg';
  function sv(tag, attrs, parent) { const e = document.createElementNS(SVGNS, tag); if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
  function stext(parent, x, y, s, o) { o = o || {}; const e = sv('text', { x: x, y: y, 'font-size': o.size || 13, 'text-anchor': o.anchor || 'middle', fill: o.fill || '#2d2552', class: o.bold ? 'lbt' : 'lb' }, parent); e.textContent = /[\u0600-\u06ff]/.test(s) ? '\u2067' + s + '\u2069' : s; e.set = v => { e.textContent = /[\u0600-\u06ff]/.test(v) ? '\u2067' + v + '\u2069' : v; }; return e; }
  function svgIn(parent, w, h, label) { const s = sv('svg', { viewBox: '0 0 ' + w + ' ' + h, class: 'lsvg', role: 'img', 'aria-label': label || 'رسم النشاط' }); parent.appendChild(s); return s; }
  function loop(host, fn) {
    let on = true, last = 0; const tick = t => { const dt = last ? Math.min(0.05, (t - last) / 1000) : 0.016; last = t; fn(dt, t / 1000); if (on) requestAnimationFrame(tick); else last = 0; };
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !on) { on = true; requestAnimationFrame(tick); } else if (!e.isIntersecting) on = false; })).observe(host);
    requestAnimationFrame(tick); return { stop() { on = false; } };
  }
  function mission(parent, items) {
    const box = el('div', 'mission'); box.innerHTML = '<h4>🎯 ' + (FEM ? 'مهمّاتكِ في المختبر' : 'مهمّاتك في المختبر') + '</h4><ul></ul><p class="mdone" hidden></p>';
    const ul = $('ul', box); const st = items.map(it => { const li = el('li', null, it.t); ul.appendChild(li); return { it, li, done: false }; });
    parent.appendChild(box); math(box);
    return { check(c) { st.forEach(z => { if (!z.done && z.it.ok(c)) { z.done = true; z.li.classList.add('ok'); burstAt(box, z.li); if (st.every(q => q.done)) { const d = $('.mdone', box); d.hidden = false; d.textContent = FEM ? 'أنجزتِ كل المهمّات! أنتِ عالِمة مختبر حقيقية 🌟' : 'أنجزت كل المهمّات! 🌟'; confetti(); } } }); } };
  }
  const K = { sv, svgIn, stext, loop, mission, burst, burstAt, confetti, FEM, W, polarGrid, v3, layout, Plot, select, slider, seg, check, numIn, legend, el, tex, math, fmt, sgn, color, $, $$, evalExpr };
  window.M31 = { K, checkAnswer, evalExpr, normStr, buildQ, sameFn };

  function boot() {
    try { initQuiz(); } catch (e) { console.error(e); }
    const labRoot = $('#lab-root');
    if (labRoot && typeof window.LAB === 'function') { try { window.LAB(labRoot, K); } catch (e) { console.error(e); labRoot.insertAdjacentHTML('beforeend', '<p>تعذّر تشغيل النشاط في هذا المتصفح.</p>'); } }
    math(document.body);
    initExamples(); initIndex();
    if (LIVELY) initLively();
    PLOTS.forEach(p => p.render());
    if (location.hash) { const t = document.getElementById(location.hash.slice(1)); if (t) setTimeout(() => t.scrollIntoView(), 60); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* دروسي على الجوال: حفظ الموقع للعمل دون إنترنت، وزر التثبيت على أندرويد */
(function () {
  'use strict';
  const me = document.currentScript;
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol) || !me) return;
  const base = me.src.replace(/assets\/engine\.js(\?.*)?$/, '');
  let deferred = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); deferred = e;
    const b = document.getElementById('instBtn'); if (b) b.hidden = false;
  });
  function setStatus(txt) { const st = document.getElementById('offSt'); if (st) { st.hidden = false; st.textContent = txt; } }
  function ask() { if (navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage('status'); }
  navigator.serviceWorker.addEventListener('message', (e) => {
    const d = e.data || {};
    if (d.type === 'status') setStatus(d.cached >= d.total ? '✓ الدروس محفوظة على هذا الجهاز، وتعمل دون إنترنت.' : 'جارٍ حفظ الدروس على هذا الجهاز… (' + d.cached + ' من ' + d.total + ')');
  });
  navigator.serviceWorker.addEventListener('controllerchange', ask);
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(base + 'sw.js', { scope: base })
      .then(() => { if (!navigator.serviceWorker.controller && document.getElementById('offSt')) setStatus('جارٍ حفظ الدروس على هذا الجهاز…'); })
      .catch(() => { const st = document.getElementById('offSt'); if (st) st.hidden = true; });
    navigator.serviceWorker.ready.then(ask);
    const b = document.getElementById('instBtn');
    if (b) b.addEventListener('click', () => { if (!deferred) return; deferred.prompt(); deferred.userChoice.finally(() => { deferred = null; b.hidden = true; }); });
    const ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const a = document.getElementById('instIos'), n = document.getElementById('instAnd');
    if (ios && a && n && a.parentNode === n.parentNode) a.parentNode.insertBefore(a, n);
    if (!ios && /Android/.test(navigator.userAgent) && a && n) n.parentNode.insertBefore(n, a);
  });
})();
