const { ctl, out, fig } = K.layout(root);
let lam = 550, dmm = 0.2, Lm = 1.0;
const P = new K.Plot(fig, { xmin: -20, xmax: 20, ymin: -0.15, ymax: 1.6, xlab: 'x (mm)', ylab: 'I' });
K.slider(ctl, { label: 'الطول الموجي \\(\\lambda\\)', min: 400, max: 700, step: 10, value: lam, fmt: v => v + ' nm' }, v => { lam = v; upd(); });
K.slider(ctl, { label: 'المسافة بين الشقين \\(d\\)', min: 0.05, max: 0.5, step: 0.01, value: dmm, fmt: v => v.toFixed(2) + ' mm' }, v => { dmm = v; upd(); });
K.slider(ctl, { label: 'بعد الشاشة \\(L\\)', min: 0.5, max: 3, step: 0.1, value: Lm, fmt: v => v.toFixed(1) + ' m' }, v => { Lm = v; upd(); });
function rgb(nm) { let r = 0, g = 0, b = 0; if (nm < 440) { r = (440 - nm) / 60; b = 1; } else if (nm < 490) { g = (nm - 440) / 50; b = 1; } else if (nm < 510) { g = 1; b = (510 - nm) / 20; } else if (nm < 580) { r = (nm - 510) / 70; g = 1; } else if (nm < 645) { r = 1; g = (645 - nm) / 65; } else r = 1; return 'rgb(' + Math.round(255 * r) + ',' + Math.round(255 * g) + ',' + Math.round(255 * b) + ')'; }
const xmm = () => lam * 1e-9 * Lm / (dmm * 1e-3) * 1000;
P.draw = p => {
  const x1 = xmm(), col = rgb(lam), I = x => Math.cos(Math.PI * x / x1) ** 2;
  const g = p.g; g.save();
  for (let px = 0; px < p.W; px += 2) { const x = p.wx(px); g.globalAlpha = I(x); g.fillStyle = col; g.fillRect(px, p.Y(1.55), 2, p.Y(1.15) - p.Y(1.55)); }
  g.restore();
  p.fn(I, col, { w: 3 });
  p.seg(0, 1.08, x1, 1.08, 'ink', { w: 1.6, arrow: true }); p.text(x1 / 2, 1.0, 'x', 'ink', { align: 'center', bold: true });
};
function upd() {
  const x1 = xmm();
  let s = '<div>\\(x = \\dfrac{\\lambda L}{d} = \\dfrac{(' + lam + ' \\times 10^{-9})(' + Lm.toFixed(1) + ')}{' + dmm.toFixed(2) + ' \\times 10^{-3}}\\)</div><div class="big">\\(x \\approx ' + K.fmt(x1, 3) + '\\ \\text{mm}\\)</div>';
  s += '<div class="verdict">الأهداب المضيئة حيث فرق المسار عدد صحيح من الأطوال الموجية. الطول الموجي الأكبر (الأحمر) والشاشة الأبعد والشقان الأقرب تعطي أهدابًا أعرض.</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
