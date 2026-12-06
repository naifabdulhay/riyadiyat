const { ctl, out, fig } = K.layout(root);
let lf = 8, K_ = 1;
const BANDS = [[3, 9, 'الراديو', 'c1'], [9, 11.5, 'الميكروويف', 'c4'], [11.5, 14.6, 'تحت الحمراء', 'c2'], [14.6, 14.9, 'المرئي', 'c5'], [14.9, 16.5, 'فوق البنفسجية', 'c3'], [16.5, 19.5, 'السينية', 'c1'], [19.5, 22, 'جاما', 'c2']];
const P = new K.Plot(fig, { xmin: 3, xmax: 22, ymin: -3, ymax: 6, bare: true });
K.slider(ctl, { label: 'التردد \\(\\log_{10} f\\)', min: 4, max: 21, step: 0.1, value: lf, fmt: a => '10^' + a.toFixed(1) + ' Hz' }, a => { lf = a; upd(); });
K.select(ctl, { label: 'الوسط', value: '1', options: [['1', 'الفراغ (K = 1)'], ['1.77', 'الماء للضوء (K ≈ 1.77)'], ['2.25', 'مادة K = 2.25'], ['4', 'مادة K = 4']] }, a => { K_ = +a; upd(); });
const band = x => BANDS.find(b => x >= b[0] && x < b[1]) || BANDS[0];
P.draw = p => {
  BANDS.forEach(b => { p.poly([[b[0], 0], [b[1], 0], [b[1], 1.6], [b[0], 1.6]], b[3], { close: true, fill: b[3], alpha: 0.25, w: 0.8 }); });
  BANDS.forEach((b, i) => p.text((b[0] + b[1]) / 2 + (i === 3 ? 0 : 0), i === 3 ? 2.2 : -0.6 - (i % 2) * 0.8, b[2], b[3], { align: 'center', size: 11, bold: true }));
  for (let x = 4; x <= 21; x += 2) p.text(x, -2.6, '10^' + x, 'mute', { align: 'center', size: 10 });
  // موجة توضيحية: طول موجي ظاهري يتناقص مع التردد
  const k = 0.6 + (lf - 4) * 0.5; p.fn(x => 4 + 1.1 * Math.sin(k * (x - 3)), band(lf)[3], { w: 2.2 });
  p.seg(lf, -0.2, lf, 1.9, 'ink', { w: 3 }); p.pt(lf, 1.9, 'ink', { r: 5 });
};
function upd() {
  const f = Math.pow(10, lf), v = 3e8 / Math.sqrt(K_), lam = v / f, b = band(lf);
  const nice = x => x >= 1 ? K.fmt(x, 3) + '\\ \\text{m}' : x >= 1e-3 ? K.fmt(x * 1e3, 3) + '\\ \\text{mm}' : x >= 1e-6 ? K.fmt(x * 1e6, 3) + '\\ \\mu\\text{m}' : x >= 1e-9 ? K.fmt(x * 1e9, 3) + '\\ \\text{nm}' : K.fmt(x * 1e12, 3) + '\\ \\text{pm}';
  const e = Math.floor(lf), m = f / Math.pow(10, e);
  let s = '<div>المنطقة: <b>' + b[2] + '</b></div><div>\\(f \\approx ' + m.toFixed(2) + ' \\times 10^{' + e + '}\\ \\text{Hz}\\)، \\(v = \\dfrac{c}{\\sqrt{K}} = ' + K.fmt(v / 1e8, 3) + ' \\times 10^8\\ \\text{m/s}\\)</div><div class="big">\\(\\lambda = \\dfrac{v}{f} \\approx ' + nice(lam) + '\\)</div>';
  if (lf < 11.5) s += '<div>طول الهوائي المناسب \\(\\approx \\tfrac{\\lambda}{2} = ' + nice(3e8 / f / 2) + '\\) (في الهواء)</div>';
  s += '<div class="verdict">كلما زاد التردد قصر الطول الموجي. وفي الوسط الأبطأ يبقى التردد كما هو ويقصر الطول الموجي.</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
