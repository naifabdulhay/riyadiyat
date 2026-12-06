const { ctl, out, fig } = K.layout(root);
const h = 6.63e-34, qe = 1.6e-19;
const PT = { e: ['إلكترون', 9.11e-31], p: ['بروتون', 1.67e-27], ball: ['كرة بيسبول', 0.145], car: ['سيارة', 1200] };
let pt = 'e', V = 75, lv = 6.7;
const P = new K.Plot(fig, { xmin: -38, xmax: 2, ymin: -3, ymax: 4, bare: true });
K.select(ctl, { label: 'الجسيم', value: pt, options: Object.keys(PT).map(k => [k, PT[k][0]]) }, a => { pt = a; gv.hidden = a !== 'e'; gs.hidden = a === 'e'; upd(); });
const gv = K.el('div', 'grp'), gs = K.el('div', 'grp'); ctl.appendChild(gv); ctl.appendChild(gs); gs.hidden = true;
K.slider(gv, { label: 'جهد التسريع \\(V\\)', min: 1, max: 10000, step: 1, value: V, fmt: a => a + ' V' }, a => { V = a; upd(); });
K.slider(gs, { label: 'السرعة \\(\\log_{10} v\\)', min: 0, max: 7.5, step: 0.1, value: 1.6, fmt: a => K.fmt(Math.pow(10, a), 3) + ' m/s' }, a => { lv = a; upd(); });
const MARK = [[-15, 'نواة'], [-10, 'ذرة'], [-6.3, 'ضوء مرئي'], [0, '1 m']];
function vel() { const m = PT[pt][1]; return pt === 'e' ? Math.sqrt(2 * qe * V / m) : Math.pow(10, lv); }
P.draw = p => {
  p.seg(-37, 0, 1, 0, 'ink', { w: 2, arrow: true });
  for (let e = -36; e <= 0; e += 3) { p.seg(e, -0.15, e, 0.15, 'ink', { w: 1.2 }); p.text(e, -0.75, '10^' + e, 'mute', { align: 'center', size: 10 }); }
  MARK.forEach(([e, n], i) => { p.seg(e, 0, e, 1.2 + (i % 2) * 0.7, 'c4', { w: 1.5, dash: [4, 3] }); p.text(e, 1.5 + (i % 2) * 0.7, n, 'c4', { align: 'center', size: 11, bold: true }); });
  const lam = h / (PT[pt][1] * vel()), e = Math.log10(lam);
  const ex = Math.max(-37, Math.min(1, e)); p.seg(ex, 3.2, ex, 0.15, 'c2', { w: 3, arrow: true }); p.text(ex, 3.6, 'λ', 'c2', { align: 'center', size: 14, bold: true });
  p.text(-37, -2.2, 'الطول (m) — مقياس لوغاريتمي', 'mute', { size: 11 });
};
function upd() {
  const m = PT[pt][1], v = vel(), lam = h / (m * v), e = Math.floor(Math.log10(lam)), mant = lam / Math.pow(10, e);
  let s = '<div>\\(m = ' + K.fmt(m / Math.pow(10, Math.floor(Math.log10(m))), 3) + ' \\times 10^{' + Math.floor(Math.log10(m)) + '}\\ \\text{kg}\\)، \\(v \\approx ' + K.fmt(v / Math.pow(10, Math.floor(Math.log10(v))), 3) + ' \\times 10^{' + Math.floor(Math.log10(v)) + '}\\ \\text{m/s}\\)</div>';
  s += '<div class="big">\\(\\lambda = \\dfrac{h}{mv} \\approx ' + mant.toFixed(2) + ' \\times 10^{' + e + '}\\ \\text{m}\\)</div>';
  const cmp = lam > 1e-7 ? 'أطول من أبعاد الذرة بكثير' : lam > 1e-12 ? 'قريب من أبعاد الذرات، فيظهر الحيود عن البلورات' : lam > 1e-16 ? 'قريب من أبعاد النواة' : 'أصغر بكثير من أي شيء يمكن قياسه، فلا يُلاحظ سلوك موجي';
  s += '<div class="verdict">الطول الموجي ' + cmp + '. ' + (pt === 'e' && v > 3e7 ? '<small>(عند هذه الجهود العالية تصبح التصحيحات النسبية مهمة.)</small>' : '') + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
