const { ctl, out, fig } = K.layout(root);
const MED = { air: ['الهواء', 1.00], water: ['الماء', 1.33], glass: ['الزجاج', 1.52], diamond: ['الماس', 2.42] };
let m1 = 'air', m2 = 'glass', th = 30;
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -5, ymax: 5, bare: true, equal: true });
const opts = Object.keys(MED).map(k => [k, MED[k][0] + ' (n = ' + MED[k][1].toFixed(2) + ')']);
K.select(ctl, { label: 'الوسط الأول (يأتي منه الضوء)', value: m1, options: opts }, v => { m1 = v; upd(); });
K.select(ctl, { label: 'الوسط الثاني', value: m2, options: opts }, v => { m2 = v; upd(); });
K.slider(ctl, { label: 'زاوية السقوط \\(\\theta_1\\)', min: 0, max: 89, step: 1, value: th, fmt: v => v + '°' }, v => { th = v; upd(); });
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
P.draw = p => {
  const n1 = MED[m1][1], n2 = MED[m2][1];
  p.poly([[-6, 0], [6, 0], [6, -5], [-6, -5]], 'c3', { close: true, fill: 'c3', alpha: 0.06 + (n2 - 1) * 0.12, w: 0 });
  p.poly([[-6, 0], [6, 0], [6, 5], [-6, 5]], 'c3', { close: true, fill: 'c3', alpha: 0.06 + (n1 - 1) * 0.12, w: 0 });
  p.seg(-6, 0, 6, 0, 'ink', { w: 2 }); p.seg(0, -5, 0, 5, 'mute', { w: 1.2, dash: [5, 5] });
  const a = rad(th), L = 4.6, s2 = n1 * Math.sin(a) / n2;
  p.seg(-L * Math.sin(a), L * Math.cos(a), 0, 0, 'c2', { w: 3.2, arrow: true });
  const tir = s2 > 1;
  const Rf = tir ? 1 : ((n1 * Math.cos(a) - n2 * Math.sqrt(1 - s2 * s2)) / (n1 * Math.cos(a) + n2 * Math.sqrt(1 - s2 * s2))) ** 2;
  p.seg(0, 0, L * Math.sin(a), L * Math.cos(a), 'c2', { w: 1 + 3 * Math.max(Rf, 0.08), arrow: true, dash: tir ? null : [6, 4] });
  if (!tir) { const b = Math.asin(s2); p.seg(0, 0, L * Math.sin(b), -L * Math.cos(b), 'c1', { w: 3.2, arrow: true }); }
  p.text(-5.8, 4.5, MED[m1][0], 'ink', { size: 13 }); p.text(-5.8, -4.5, MED[m2][0], 'ink', { size: 13 });
};
function upd() {
  const n1 = MED[m1][1], n2 = MED[m2][1], s2 = n1 * Math.sin(rad(th)) / n2;
  K.legend(P, [['c2', 'الساقط والمنعكس'], ['c1', 'المنكسر']]);
  let s = '<div>\\(' + n1.toFixed(2) + '\\sin ' + th + '^\\circ = ' + n2.toFixed(2) + '\\sin\\theta_2\\)</div>';
  const crit = n1 > n2 ? deg(Math.asin(n2 / n1)) : null;
  if (s2 > 1) s += '<div class="big">انعكاس كلي داخلي</div><div class="verdict">زاوية السقوط أكبر من الزاوية الحرجة \\(' + K.fmt(crit, 3) + '^\\circ\\)، فلا يخرج الضوء إلى ' + MED[m2][0] + ' بل ينعكس كله.</div>';
  else {
    const t2 = deg(Math.asin(s2));
    s += '<div class="big">\\(\\theta_2 \\approx ' + K.fmt(t2, 3) + '^\\circ\\)</div>';
    s += '<div class="verdict">' + (n2 > n1 ? 'دخل الضوء وسطًا أكبر معامل انكسار فتباطأ واقترب من العمود المقام.' : n2 < n1 ? 'دخل الضوء وسطًا أصغر معامل انكسار فتسارع وابتعد عن العمود المقام' + (crit ? '، والزاوية الحرجة هنا \\(' + K.fmt(crit, 3) + '^\\circ\\).' : '.') : 'الوسطان متماثلان: لا انكسار.') + ' سُمك الشعاع المنعكس يدل تقريبًا على نسبة الضوء المنعكس.</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
