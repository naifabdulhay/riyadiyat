const { ctl, out, fig } = K.layout(root);
const LQ = {
  water: { name: 'الماء', g: 0.073, th: 0, rho: 1000, col: 'c3' },
  alc: { name: 'الكحول', g: 0.022, th: 0, rho: 790, col: 'c4' },
  hg: { name: 'الزئبق', g: 0.48, th: 140, rho: 13600, col: 'mute' }
};
let key = 'water', rmm = 0.5;
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -1, ymax: 11, bare: true });
K.seg(ctl, { label: 'السائل', value: key, options: [['water', 'الماء'], ['alc', 'الكحول'], ['hg', 'الزئبق']] }, v => { key = v; upd(); });
K.slider(ctl, { label: 'نصف قطر الأنبوب \\(r\\)', min: 0.1, max: 2, step: 0.1, value: rmm, fmt: v => v.toFixed(1) + ' mm' }, v => { rmm = v; upd(); });
const hOf = () => { const q = LQ[key]; return 2 * q.g * Math.cos(q.th * Math.PI / 180) / (q.rho * 9.8 * rmm / 1000) * 1000; }; // mm
P.draw = p => {
  const q = LQ[key], h = hOf(), base = 4, sc = 0.04; // 1 mm = 0.04 وحدة رسم
  const yl = Math.max(0.6, Math.min(10.4, base + h * sc));
  p.poly([[-5, base], [5, base], [5, 0.3], [-5, 0.3]], q.col, { close: true, fill: q.col, alpha: 0.35, w: 0 });
  p.poly([[-5.2, 9], [-5.2, 0.1], [5.2, 0.1], [5.2, 9]], 'ink', { w: 2.5 });
  const w = 0.25 + rmm * 0.35;
  p.poly([[-w, yl], [w, yl], [w, 0.8], [-w, 0.8]], q.col, { close: true, fill: q.col, alpha: 0.55, w: 0 });
  const d = 0.25;
  p.fn(x => key === 'hg' ? yl + d * (1 - (x / w) ** 2) : yl + d * (x / w) ** 2, q.col, { w: 3, from: -w, to: w });
  p.seg(-w, 0.8, -w, 10.8, 'ink', { w: 2 }); p.seg(w, 0.8, w, 10.8, 'ink', { w: 2 });
  p.seg(w + 0.3, base, w + 0.3, yl, 'c2', { w: 2, arrow: Math.abs(yl - base) > 0.3 });
  p.text(-4.6, base + 0.4, 'مستوى السائل', 'ink', { size: 12 });
};
function upd() {
  const q = LQ[key], h = hOf();
  let s = '<div>السائل: <b>' + q.name + '</b>، نصف قطر الأنبوب \\(' + rmm.toFixed(1) + '\\ \\text{mm}\\)</div>';
  s += '<div class="big">' + (h >= 0 ? 'يرتفع' : 'ينخفض') + ' \\(' + K.fmt(Math.abs(h), 3) + '\\ \\text{mm}\\)</div>';
  s += '<div>شكل السطح في الأنبوب: <b>' + (key === 'hg' ? 'محدّب' : 'مقعّر') + '</b></div>';
  const v = key === 'hg' ? 'قوى التماسك بين جزيئات الزئبق أكبر من تلاصقه بالزجاج، فيتكوّر سطحه وينخفض في الأنبوب.' : 'قوى التلاصق بين ' + q.name + ' والزجاج أكبر من قوى تماسكه، فيتسلق الجدار ويرتفع. وكلما ضاق الأنبوب زاد الارتفاع (الارتفاع يتناسب عكسيًّا مع نصف القطر).';
  s += '<div class="verdict">' + v + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
