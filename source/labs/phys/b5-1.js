const { ctl, out, fig } = K.layout(root);
const U = 1.6605e-27, Q = 1.6e-19;
const EL = { C: ['الكربون', [[12, 'C-12'], [13, 'C-13'], [14, 'C-14']]], Ne: ['النيون', [[20, 'Ne-20'], [22, 'Ne-22']]], Cl: ['الكلور', [[35, 'Cl-35'], [37, 'Cl-37']]] };
let el = 'Ne', V = 1000, B = 0.10;
const P = new K.Plot(fig, { xmin: -0.2, xmax: 1.4, ymin: -0.3, ymax: 0.75, bare: true, equal: true });
K.select(ctl, { label: 'العنصر', value: el, options: Object.keys(EL).map(k => [k, EL[k][0]]) }, a => { el = a; upd(); });
K.slider(ctl, { label: 'جهد التسريع \\(V\\)', min: 200, max: 3000, step: 100, value: V, fmt: a => a + ' V' }, a => { V = a; upd(); });
K.slider(ctl, { label: 'المجال \\(B\\)', min: 0.05, max: 0.4, step: 0.01, value: B, fmt: a => a.toFixed(2) + ' T' }, a => { B = a; upd(); });
const COL = ['c1', 'c2', 'c4'];
const rad = (m, v = V, b = B) => Math.sqrt(2 * m * U * v / Q) / b;
const span = () => { const A = EL[el][1][EL[el][1].length - 1][0]; return Math.max(2 * rad(A, 1000, 0.1), 2 * rad(A)); };
P.draw = p => {
  const iso = EL[el][1], D = span();
  p.poly([[-0.15 * D, 0], [1.15 * D, 0], [1.15 * D, 0.62 * D], [-0.15 * D, 0.62 * D]], 'c3', { close: true, fill: 'c3', alpha: 0.06, w: 0 });
  p.text(1.08 * D, 0.56 * D, 'B ⊙', 'c3', { align: 'center', size: 12, bold: true });
  p.seg(-0.15 * D, 0, 1.15 * D, 0, 'ink', { w: 4 }); p.text(0.5 * D, -0.07 * D, 'الكاشف', 'ink', { align: 'center', size: 12 });
  p.seg(0, -0.12 * D, 0, 0, 'c5', { w: 3, arrow: true }); p.text(0.03 * D, -0.1 * D, 'أيونات', 'c5', { size: 11 });
  iso.forEach(([A, n], i) => { const r = rad(A); p.param(t => r - r * Math.cos(t), t => r * Math.sin(t), 0, Math.PI, COL[i], { w: 2.6 }); p.pt(2 * r, 0, COL[i], { r: 6 }); p.text(2 * r + (i - (iso.length - 1) / 2) * 0.07 * D, -0.05 * D - 0.06 * D * i, n, COL[i], { align: 'center', size: 11, bold: true }); });
};
function upd() {
  const iso = EL[el][1], D = span();
  P.set({ xmin: -0.2 * D, xmax: 1.2 * D, ymin: -0.3 * D, ymax: 0.65 * D });
  let s = '<div>\\(r = \\dfrac{1}{B}\\sqrt{\\dfrac{2mV}{q}}\\)</div><div class="tbl-out"><table class="t"><thead><tr><th>النظير</th><th>\\(m\\ (\\text{kg})\\)</th><th>\\(r\\ (\\text{cm})\\)</th></tr></thead><tbody>';
  iso.forEach(([A, n]) => { s += '<tr><td>' + n + '</td><td>\\(' + K.fmt(A * U * 1e26, 3) + ' \\times 10^{-26}\\)</td><td>' + (rad(A) * 100).toFixed(2) + '</td></tr>'; });
  const d = 2 * (rad(iso[iso.length - 1][0]) - rad(iso[0][0]));
  s += '</tbody></table></div><div>المسافة بين أخف نظير وأثقله على الكاشف \\(\\approx ' + (d * 100).toFixed(2) + '\\ \\text{cm}\\)</div>';
  s += '<div class="verdict">الأيونات الأثقل ترسم أنصاف دوائر أكبر، فتسقط أبعد على الكاشف. المجال الأقوى يصغّر المسارات ويقرّبها، والجهد الأكبر يكبّرها.</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
