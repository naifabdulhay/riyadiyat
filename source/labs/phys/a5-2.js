const { ctl, out, fig } = K.layout(root);
let type = 'cc', d0 = 30, f0 = 10, h0 = 4;
const P = new K.Plot(fig, { xmin: -70, xmax: 30, ymin: -25, ymax: 25, bare: false, xlab: 'cm', ylab: '' });
K.seg(ctl, { label: 'نوع المرآة', value: type, options: [['cc', 'مقعرة'], ['cv', 'محدبة']] }, v => { type = v; upd(); });
K.slider(ctl, { label: 'بعد الجسم \\(d_o\\)', min: 3, max: 60, step: 1, value: d0, fmt: v => v + ' cm' }, v => { d0 = v; upd(); });
K.slider(ctl, { label: 'مقدار البعد البؤري \\(|f|\\)', min: 5, max: 20, step: 1, value: f0, fmt: v => v + ' cm' }, v => { f0 = v; upd(); });
const fval = () => type === 'cc' ? f0 : -f0;
P.draw = p => {
  const f = fval(), R = 2 * f;
  // المرآة: قوس صغير حول x = 0
  p.param(t => (type === 'cc' ? -1 : 1) * (t * t) / 120, t => t, -22, 22, 'ink', { w: 4 });
  p.seg(-70, 0, 30, 0, 'axis', { w: 1 });
  p.pt(-f, 0, 'c4', { r: 5, label: 'F', dy: 14, dx: 0, align: 'center' }); p.pt(-R, 0, 'c4', { r: 4, label: 'C', dy: 14, dx: 0, align: 'center' });
  const xo = -d0; p.seg(xo, 0, xo, h0, 'c2', { w: 4, arrow: true });
  const fin = (1 / f - 1 / d0); const di = Math.abs(fin) < 1e-9 ? Infinity : 1 / fin; const m = -di / d0; const hi = m * h0;
  // الشعاع 1: موازٍ للمحور ثم يمر بالبؤرة (أو يبدو قادمًا منها)
  p.seg(xo, h0, 0, h0, 'c1', { w: 2.2, arrow: true });
  const s1 = (0 - h0) / (-f - 0); // ميل الخط المار بـ (0,h0) و (-f,0)
  p.seg(0, h0, -70, h0 + s1 * (-70), 'c1', { w: 2.2 });
  if (f < 0 || di < 0) p.seg(0, h0, 30, h0 + s1 * 30, 'c1', { w: 1.3, dash: [4, 4] });
  // الشعاع 2: نحو رأس المرآة وينعكس متماثلًا حول المحور
  p.seg(xo, h0, 0, 0, 'c3', { w: 2.2, arrow: true });
  const s2 = h0 / d0; p.seg(0, 0, -70, -70 * s2, 'c3', { w: 2.2 });
  if (f < 0 || di < 0) p.seg(0, 0, 30, 30 * s2, 'c3', { w: 1.3, dash: [4, 4] });
  if (Number.isFinite(di)) { const xi = -di; p.seg(xi, 0, xi, hi, di > 0 ? 'c2' : 'c2', { w: 3, arrow: true, dash: di > 0 ? null : [5, 4] }); }
};
function upd() {
  const f = fval(); const fin = 1 / f - 1 / d0; const di = Math.abs(fin) < 1e-9 ? Infinity : 1 / fin; const m = -di / d0;
  K.legend(P, [['c1', 'شعاع موازٍ للمحور'], ['c3', 'شعاع نحو رأس المرآة'], ['c2', 'الجسم والصورة']]);
  let s = '<div>\\(\\dfrac{1}{d_i} = \\dfrac{1}{' + f + '} - \\dfrac{1}{' + d0 + '}\\)</div>';
  if (!Number.isFinite(di)) s += '<div class="big">لا تتكوّن صورة</div><div class="verdict">الجسم في البؤرة: الأشعة المنعكسة متوازية فلا تلتقي.</div>';
  else {
    s += '<div class="big">\\(d_i \\approx ' + K.fmt(di, 3) + '\\ \\text{cm}\\)</div><div>\\(m = -\\dfrac{d_i}{d_o} \\approx ' + K.fmt(m, 3) + '\\)</div>';
    const kind = di > 0 ? 'حقيقية' : 'خيالية', ori = m < 0 ? 'مقلوبة' : 'معتدلة', size = Math.abs(Math.abs(m) - 1) < 0.02 ? 'مساوية للجسم' : Math.abs(m) > 1 ? 'مكبّرة' : 'مصغّرة';
    s += '<div class="verdict">الصورة <b>' + kind + ' ' + ori + ' ' + size + '</b>' + (di > 0 ? '، تتكوّن أمام المرآة من التقاء الأشعة فعلًا.' : '، تتكوّن خلف المرآة من التقاء امتدادات الأشعة (الخطوط المتقطعة).') + '</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
