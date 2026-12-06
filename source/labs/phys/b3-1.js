const { ctl, out, fig } = K.layout(root);
let mode = 'wire', dir = 'out', I = 5, N = 100, Is = 2, core = 'iron';
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -5, ymax: 5, bare: true, equal: true });
const gw = K.el('div', 'grp'), gs = K.el('div', 'grp');
K.seg(ctl, { label: 'النشاط', value: mode, options: [['wire', 'السلك المستقيم'], ['sol', 'الملف اللولبي']] }, v => { mode = v; gw.hidden = v !== 'wire'; gs.hidden = v !== 'sol'; upd(); });
ctl.appendChild(gw); ctl.appendChild(gs); gs.hidden = true;
K.seg(gw, { label: 'اتجاه التيار', value: dir, options: [['out', 'خارج من الشاشة ⊙'], ['in', 'داخل إلى الشاشة ⊗']] }, v => { dir = v; upd(); });
K.slider(gw, { label: 'شدة التيار \\(I\\)', min: 1, max: 20, step: 1, value: I, fmt: v => v + ' A' }, v => { I = v; upd(); });
K.slider(gs, { label: 'عدد اللفات', min: 20, max: 400, step: 20, value: N }, v => { N = v; upd(); });
K.slider(gs, { label: 'التيار', min: 0.5, max: 5, step: 0.5, value: Is, fmt: v => v + ' A' }, v => { Is = v; upd(); });
K.seg(gs, { label: 'القلب', value: core, options: [['air', 'هواء'], ['iron', 'حديد']] }, v => { core = v; upd(); });
function needle(p, x, y, ang, len) { const c = Math.cos(ang), s = Math.sin(ang); p.seg(x - c * len, y - s * len, x, y, 'c3', { w: 3 }); p.seg(x, y, x + c * len, y + s * len, 'c2', { w: 3, arrow: true }); }
P.draw = p => {
  if (mode === 'wire') {
    const sg = dir === 'out' ? 1 : -1;
    [1.4, 2.6, 3.8].forEach((r, k) => { p.param(t => r * Math.cos(t), t => r * Math.sin(t), 0, 2 * Math.PI, 'c1', { w: 2.2 - k * 0.5 }); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; const x = r * Math.cos(a), y = r * Math.sin(a); p.seg(x, y, x - sg * 0.35 * Math.sin(a), y + sg * 0.35 * Math.cos(a), 'c1', { w: 1.6, arrow: true }); } });
    [[0, 4.6], [4.6, 0], [0, -4.6], [-4.6, 0], [3.3, 3.3], [-3.3, -3.3], [3.3, -3.3], [-3.3, 3.3]].forEach(([x, y]) => { const a = Math.atan2(y, x) + sg * Math.PI / 2; needle(p, x, y, a, 0.45); });
    p.pt(0, 0, 'ink', { r: 13 }); p.pt(0, 0, 'paper', { r: 10 });
    if (dir === 'out') p.pt(0, 0, 'ink', { r: 3.5 }); else { p.seg(-0.35, -0.35, 0.35, 0.35, 'ink', { w: 2.5 }); p.seg(-0.35, 0.35, 0.35, -0.35, 'ink', { w: 2.5 }); }
  } else {
    const B = Is * N * (core === 'iron' ? 50 : 1), L = 6;
    for (let k = 0; k < 14; k++) { const x = -3 + k * 6 / 13; p.param(t => x + 0.12 * Math.cos(t), t => 1.4 * Math.sin(t), 0, 2 * Math.PI, 'c5', { w: 1.6 }); }
    if (core === 'iron') p.poly([[-3.2, -0.7], [3.2, -0.7], [3.2, 0.7], [-3.2, 0.7]], 'mute', { close: true, fill: 'mute', alpha: 0.45, w: 1 });
    const nl = Math.min(7, 2 + Math.round(Math.log10(B)));
    for (let j = 0; j < nl; j++) {
      const off = (j - (nl - 1) / 2) * 0.35; p.seg(-3.4, off, 3.6, off, 'c1', { w: 1.6, arrow: true });
      if (Math.abs(off) < 0.01) { p.seg(3.6, 0, 5.6, 0, 'c1', { w: 1.1, arrow: true }); p.seg(-5.6, 0, -3.4, 0, 'c1', { w: 1.1, arrow: true }); continue; }
      const sg = Math.sign(off), h = Math.min(4.7 - Math.abs(off), 1.3 + Math.abs(off) * 2.6);
      p.param(t => 3.6 * Math.cos(t) * (1 + 0.25 * Math.sin(t)), t => off + sg * h * Math.sin(t), 0, Math.PI, 'c1', { w: 1.1 });
      const yt = off + sg * h; p.seg(0.3, yt, -0.3, yt, 'c1', { w: 1.6, arrow: true });
    }
    p.text(4.6, 0, 'N', 'c2', { bold: true, size: 18 }); p.text(-4.6, 0, 'S', 'c3', { bold: true, size: 18 });
  }
};
function upd() {
  let s;
  if (mode === 'wire') {
    const B = 2e-7 * I / 0.02;
    s = '<div>اتجاه المجال: <b>' + (dir === 'out' ? 'عكس عقارب الساعة' : 'مع عقارب الساعة') + '</b></div><div>عند بعد \\(2\\ \\text{cm}\\): \\(B = \\dfrac{\\mu_0 I}{2\\pi r} \\approx ' + K.fmt(B * 1e6, 3) + '\\ \\mu\\text{T}\\) <small>(للاستزادة)</small></div>';
    s += '<div class="verdict">بقاعدة اليد اليمنى الأولى: الإبهام مع التيار، والأصابع تلتف مع المجال. خطوط المجال دوائر تتباعد كلما ابتعدنا لأن المجال يضعف. اعكس التيار تنعكس الإبر.</div>';
  } else {
    const rel = Is * N * (core === 'iron' ? 50 : 1) / 200;
    s = '<div>قوة المغناطيس النسبية</div><div class="big">\\(\\times ' + K.fmt(rel, 3) + '\\)</div>';
    s += '<div class="verdict">المجال داخل الملف شبه منتظم، والطرف الذي تخرج منه الخطوط هو القطب الشمالي (القاعدة الثانية لليد اليمنى). القلب الحديدي يضاعف المجال عشرات المرات بتوافق مناطقه المغناطيسية.</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
