const { ctl, out, fig } = K.layout(root);
let mode = 'tr', A = 1.5, lam = 4, f = 0.5, t = 0;
const P = new K.Plot(fig, { xmin: 0, xmax: 16, ymin: -4, ymax: 4, xlab: 'x (m)', ylab: 'y' });
K.seg(ctl, { label: 'نوع الموجة', value: mode, options: [['tr', 'مستعرضة'], ['lo', 'طولية']] }, v => { mode = v; upd(); });
K.slider(ctl, { label: 'السعة \\(A\\)', min: 0.5, max: 3, step: 0.25, value: A, fmt: v => v + ' m' }, v => { A = v; upd(); });
K.slider(ctl, { label: 'الطول الموجي \\(\\lambda\\)', min: 2, max: 8, step: 0.5, value: lam, fmt: v => v + ' m' }, v => { lam = v; upd(); });
K.slider(ctl, { label: 'التردد \\(f\\)', min: 0.25, max: 2, step: 0.25, value: f, fmt: v => v + ' Hz' }, v => { f = v; upd(); });
K.slider(ctl, { label: 'الزمن \\(t\\)', min: 0, max: 8, step: 0.05, value: t, fmt: v => v.toFixed(2) + ' s' }, v => { t = v; upd(); });
const y = x => A * Math.sin(2 * Math.PI * (x / lam - f * t));
P.draw = p => {
  const x0 = 4;
  if (mode === 'tr') {
    p.fn(y, 'c1', { w: 3 });
    for (let x = 0.5; x < 16; x += 1) p.pt(x, y(x), 'c3', { r: 3 });
    p.pt(x0, y(x0), 'c2', { r: 7, ring: true }); p.seg(x0, -A, x0, A, 'c2', { w: 1, dash: [3, 4] });
    const xc = ((0.25 + f * t) * lam) % lam; for (let k = xc; k < 16; k += lam) p.text(k, A + 0.5, 'قمة', 'c4', { align: 'center', size: 12 });
  } else {
    for (let i = 0; i <= 64; i++) { const xe = i * 0.25, d = 0.18 * A * Math.sin(2 * Math.PI * (xe / lam - f * t)); p.seg(xe + d, -2.5, xe + d, 2.5, i === 16 ? 'c2' : 'c1', { w: i === 16 ? 3 : 1.6 }); }
  }
  p.seg(0.3, -3.4, 0.3 + Math.min(lam * f, 15), -3.4, 'c4', { w: 2, arrow: true });
};
function upd() {
  K.legend(P, mode === 'tr' ? [['c1', 'الموجة'], ['c2', 'جسيم واحد في الوسط']] : [['c1', 'حلقات النابض'], ['c2', 'حلقة واحدة']]);
  let s = '<div>\\(v = \\lambda f = (' + lam + ')(' + f + ')\\)</div><div class="big">\\(v = ' + K.fmt(lam * f, 3) + '\\ \\text{m/s}\\)</div>';
  s += '<div>الزمن الدوري \\(T = 1/f = ' + K.fmt(1 / f, 3) + '\\ \\text{s}\\)، والسهم البنفسجي المسافة التي تقطعها الموجة في ثانية.</div>';
  s += '<div class="verdict">' + (mode === 'tr' ? 'الجسيم الأحمر يتحرك لأعلى ولأسفل فقط، بينما تتقدم القمم إلى اليمين: الموجة تنقل الطاقة لا المادة.' : 'الحلقة الحمراء تتحرك يمينًا ويسارًا حول موضعها، والتضاغطات (الحلقات المتقاربة) تنتقل على طول النابض.') + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
