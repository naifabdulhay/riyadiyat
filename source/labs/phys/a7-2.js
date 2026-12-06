const { ctl, out, fig } = K.layout(root);
let mode = 'slit', lam = 546, wmm = 0.05, Lm = 0.75, N = 600;
const P = new K.Plot(fig, { xmin: -40, xmax: 40, ymin: -0.15, ymax: 1.6, xlab: 'x (mm)', ylab: 'I' });
const gs = K.el('div', 'grp'), gg = K.el('div', 'grp');
K.seg(ctl, { label: 'النشاط', value: mode, options: [['slit', 'الشق المفرد'], ['grat', 'المحزوز']] }, v => { mode = v; gs.hidden = v !== 'slit'; gg.hidden = v !== 'grat'; upd(); });
ctl.appendChild(gs); ctl.appendChild(gg); gg.hidden = true;
K.slider(ctl, { label: 'الطول الموجي \\(\\lambda\\)', min: 400, max: 700, step: 10, value: lam, fmt: v => v + ' nm' }, v => { lam = v; upd(); });
K.slider(gs, { label: 'عرض الشق \\(w\\)', min: 0.02, max: 0.2, step: 0.01, value: wmm, fmt: v => v.toFixed(2) + ' mm' }, v => { wmm = v; upd(); });
K.slider(gs, { label: 'بعد الشاشة \\(L\\)', min: 0.5, max: 2, step: 0.05, value: Lm, fmt: v => v.toFixed(2) + ' m' }, v => { Lm = v; upd(); });
K.slider(gg, { label: 'عدد الشقوق لكل مليمتر', min: 100, max: 1200, step: 50, value: N }, v => { N = v; upd(); });
function rgb(nm) { let r = 0, g = 0, b = 0; if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1; return 'rgb(' + Math.round(255 * r) + ',' + Math.round(255 * g) + ',' + Math.round(255 * b) + ')'; }
const x1 = () => lam * 1e-9 * Lm / (wmm * 1e-3) * 1000;
P.draw = p => {
  const col = rgb(lam);
  if (mode === 'slit') {
    const a = x1(), I = x => { const u = Math.PI * x / a; return Math.abs(u) < 1e-9 ? 1 : (Math.sin(u) / u) ** 2; };
    const g = p.g; g.save(); for (let px = 0; px < p.W; px += 2) { g.globalAlpha = Math.min(1, Math.sqrt(I(p.wx(px)))); g.fillStyle = col; g.fillRect(px, p.Y(1.55), 2, p.Y(1.15) - p.Y(1.55)); } g.restore();
    p.fn(I, col, { w: 3 }); p.seg(-a, 1.08, a, 1.08, 'ink', { w: 1.6, arrow: true }); p.seg(a, 1.08, -a, 1.08, 'ink', { w: 1.6, arrow: true });
  } else {
    const d = 1e-3 / N, s = lam * 1e-9 / d;
    [-1, 0, 1].forEach(k => { if (Math.abs(k * s) < 1) { const th = Math.asin(k * s) * 180 / Math.PI; p.seg(0, 0, 60 * Math.sin(th * Math.PI / 180), 60 * Math.cos(th * Math.PI / 180), k ? col : 'ink', { w: 3 }); if (k) p.text(55 * Math.sin(th * Math.PI / 180), 55 * Math.cos(th * Math.PI / 180) + 4, (k > 0 ? '' : '−') + K.fmt(Math.abs(th), 3) + '°', 'ink', { align: 'center', size: 12 }); } });
    p.seg(-60, 0, 60, 0, 'c3', { w: 5 }); p.text(0, -5, 'المحزوز', 'c3', { align: 'center', size: 12 });
  }
};
function upd() {
  let s;
  if (mode === 'slit') {
    P.set({ xmin: -40, xmax: 40, ymin: -0.15, ymax: 1.6, bare: false, equal: false, xlab: 'x (mm)', ylab: 'I' });
    s = '<div>\\(2x_1 = \\dfrac{2\\lambda L}{w}\\)</div><div class="big">\\(2x_1 \\approx ' + K.fmt(2 * x1(), 3) + '\\ \\text{mm}\\)</div><div class="verdict">الشق الأضيق والطول الموجي الأكبر يعطيان هدبًا مركزيًّا أعرض. الهدب المركزي أشد بكثير من الأهداب الجانبية.</div>';
  } else {
    P.set({ xmin: -70, xmax: 70, ymin: -10, ymax: 70, bare: true, equal: true });
    const d = 1e-3 / N, sn = lam * 1e-9 / d;
    s = '<div>\\(d = \\dfrac{1}{' + N + '}\\ \\text{mm} = ' + K.fmt(d * 1e6, 3) + '\\ \\mu\\text{m}\\)</div><div>\\(\\sin\\theta = \\dfrac{\\lambda}{d} = ' + K.fmt(sn, 3) + '\\)</div>';
    s += sn < 1 ? '<div class="big">\\(\\theta \\approx ' + K.fmt(Math.asin(sn) * 180 / Math.PI, 3) + '^\\circ\\)</div><div class="verdict">كلما زاد عدد الشقوق لكل مليمتر صغرت d فزادت زاوية الحيود، والأحمر يحيد أكثر من البنفسجي.</div>' : '<div class="big">لا يظهر هدب أول</div><div class="verdict">الطول الموجي أكبر من المسافة بين الشقوق، فلا توجد زاوية تحقق المعادلة.</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
