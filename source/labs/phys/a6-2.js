const { ctl, out, fig } = K.layout(root);
let type = 'cx', d0 = 32, f0 = 20, h0 = 6;
const P = new K.Plot(fig, { xmin: -80, xmax: 100, ymin: -30, ymax: 30, xlab: 'cm', ylab: '' });
K.seg(ctl, { label: 'نوع العدسة', value: type, options: [['cx', 'محدبة'], ['cc', 'مقعرة']] }, v => { type = v; upd(); });
K.slider(ctl, { label: 'بعد الجسم \\(d_o\\)', min: 4, max: 75, step: 1, value: d0, fmt: v => v + ' cm' }, v => { d0 = v; upd(); });
K.slider(ctl, { label: 'مقدار البعد البؤري \\(|f|\\)', min: 8, max: 30, step: 1, value: f0, fmt: v => v + ' cm' }, v => { f0 = v; upd(); });
const fval = () => type === 'cx' ? f0 : -f0;
P.draw = p => {
  const f = fval(), xo = -d0;
  // شكل العدسة
  const w = 2.2, Hh = 24;
  if (type === 'cx') p.param(t => w * Math.cos(t), t => Hh * Math.sin(t), 0, 2 * Math.PI, 'c3', { w: 2.5 });
  else { p.poly([[-3, Hh], [3, Hh], [1, 0], [3, -Hh], [-3, -Hh], [-1, 0], [-3, Hh]], 'c3', { w: 2.5 }); }
  p.seg(-80, 0, 100, 0, 'axis', { w: 1 });
  p.pt(-Math.abs(f), 0, 'c4', { r: 4.5, label: 'F', dy: 14, dx: 0, align: 'center' }); p.pt(Math.abs(f), 0, 'c4', { r: 4.5, label: 'F', dy: 14, dx: 0, align: 'center' });
  p.pt(-2 * Math.abs(f), 0, 'c4', { r: 3, label: '2F', dy: 14, dx: 0, align: 'center' }); p.pt(2 * Math.abs(f), 0, 'c4', { r: 3, label: '2F', dy: 14, dx: 0, align: 'center' });
  p.seg(xo, 0, xo, h0, 'c2', { w: 4, arrow: true });
  const fin = 1 / f - 1 / d0, di = Math.abs(fin) < 1e-9 ? Infinity : 1 / fin, m = -di / d0, hi = m * h0;
  // شعاع 1: موازٍ ثم ينكسر عبر F (محدبة) أو يبدو قادمًا من F في جهة الجسم (مقعرة): خط يمر بـ (0,h0) و (f,0)
  p.seg(xo, h0, 0, h0, 'c1', { w: 2.2, arrow: true });
  const s1 = -h0 / f; p.seg(0, h0, 100, h0 + s1 * 100, 'c1', { w: 2.2 });
  if (di < 0) p.seg(0, h0, -80, h0 + s1 * -80, 'c1', { w: 1.3, dash: [4, 4] });
  // شعاع 2: عبر المركز البصري دون انحراف
  const s2 = -h0 / d0; p.seg(xo, h0, 100, h0 + s2 * (100 - xo), 'c3', { w: 2.2 });
  if (di < 0) p.seg(xo, h0, -80, h0 + s2 * (-80 - xo), 'c3', { w: 1.3, dash: [4, 4] });
  if (Number.isFinite(di) && Math.abs(di) < 400) p.seg(di, 0, di, hi, 'c2', { w: 3, arrow: true, dash: di > 0 ? null : [5, 4] });
};
function upd() {
  const f = fval(), fin = 1 / f - 1 / d0, di = Math.abs(fin) < 1e-9 ? Infinity : 1 / fin, m = -di / d0;
  K.legend(P, [['c1', 'شعاع موازٍ للمحور'], ['c3', 'شعاع عبر المركز'], ['c2', 'الجسم والصورة']]);
  let s = '<div>\\(\\dfrac{1}{d_i} = \\dfrac{1}{' + f + '} - \\dfrac{1}{' + d0 + '}\\)</div>';
  if (!Number.isFinite(di)) s += '<div class="big">لا تتكوّن صورة</div><div class="verdict">الجسم في البؤرة: الأشعة المنكسرة متوازية.</div>';
  else {
    s += '<div class="big">\\(d_i \\approx ' + K.fmt(di, 3) + '\\ \\text{cm}\\)</div><div>\\(m \\approx ' + K.fmt(m, 3) + '\\)</div>';
    const kind = di > 0 ? 'حقيقية' : 'خيالية', ori = m < 0 ? 'مقلوبة' : 'معتدلة', size = Math.abs(Math.abs(m) - 1) < 0.03 ? 'مساوية للجسم' : Math.abs(m) > 1 ? 'مكبّرة' : 'مصغّرة';
    s += '<div class="verdict">الصورة <b>' + kind + ' ' + ori + ' ' + size + '</b>' + (di > 0 ? ' في الجهة الأخرى من العدسة؛ يمكن استقبالها على شاشة.' : ' في جهة الجسم؛ تُرى من خلال العدسة ولا تُستقبل على شاشة.') + (Math.abs(di) >= 400 ? ' (الصورة بعيدة جدًّا خارج الرسم).' : '') + '</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
