const { ctl, out, fig } = K.layout(root);
const Kc = 9e9;
let qa = 6, qb = 3, r = 5, mode = 'pic';
const P = new K.Plot(fig, { xmin: -1, xmax: 11, ymin: -3, ymax: 3, bare: true, equal: true });
K.seg(ctl, { label: 'العرض', value: mode, options: [['pic', 'الشحنتان'], ['graph', 'منحنى F مع r']] }, v => { mode = v; upd(); });
K.slider(ctl, { label: 'الشحنة \\(q_A\\)', min: -10, max: 10, step: 1, value: qa, fmt: v => v + ' μC' }, v => { qa = v; upd(); });
K.slider(ctl, { label: 'الشحنة \\(q_B\\)', min: -10, max: 10, step: 1, value: qb, fmt: v => v + ' μC' }, v => { qb = v; upd(); });
K.slider(ctl, { label: 'المسافة \\(r\\)', min: 2, max: 10, step: 0.5, value: r, fmt: v => v + ' cm' }, v => { r = v; upd(); });
const F = rr => Kc * Math.abs(qa * qb) * 1e-12 / (rr / 100) ** 2;
P.draw = p => {
  if (mode === 'pic') {
    const xa = 0.5, xb = 0.5 + r, col = q => q > 0 ? 'c2' : q < 0 ? 'c3' : 'mute';
    p.seg(xa, -1.6, xb, -1.6, 'mute', { w: 1, arrow: true }); p.seg(xb, -1.6, xa, -1.6, 'mute', { w: 1, arrow: true }); p.text((xa + xb) / 2, -2.2, 'r = ' + r + ' cm', 'ink', { align: 'center', size: 12 });
    const f = F(r), L = qa * qb === 0 ? 0 : Math.min(3, 0.6 + Math.log10(1 + f) * 0.9), rep = qa * qb > 0;
    if (L > 0) { p.seg(xa, 0, rep ? xa - L : xa + L, 0, 'c4', { w: 3.5, arrow: true }); p.seg(xb, 0, rep ? xb + L : xb - L, 0, 'c4', { w: 3.5, arrow: true }); }
    [[xa, qa, 'A'], [xb, qb, 'B']].forEach(([x, q, n]) => { p.pt(x, 0, col(q), { r: 10 + Math.abs(q) }); p.text(x, 0, q > 0 ? '+' : q < 0 ? '−' : '0', 'paper', { align: 'center', bold: true, size: 16 }); p.text(x, 1.4, n, 'ink', { align: 'center', bold: true }); });
  } else {
    p.fn(x => F(x), 'c1', { w: 3, from: 1 });
    p.pt(r, F(r), 'c2', { r: 7, ring: true });
  }
};
function upd() {
  if (mode === 'pic') { P.set({ xmin: -4, xmax: 14, ymin: -3, ymax: 3, bare: true, equal: true }); const lg = fig.querySelector('.legend'); if (lg) lg.innerHTML = ''; }
  else { P.set({ xmin: 0, xmax: 11, ymin: 0, ymax: Math.max(10, F(2) * 1.05), bare: false, equal: false, xlab: 'r (cm)', ylab: 'F (N)' }); K.legend(P, [['c1', 'F = K\\dfrac{|q_Aq_B|}{r^2}']]); }
  const f = F(r);
  let s = '<div>\\(F = (9.0 \\times 10^9)\\dfrac{(' + qa + ' \\times 10^{-6})(' + qb + ' \\times 10^{-6})}{(' + (r / 100).toFixed(3) + ')^2}\\)</div><div class="big">\\(F \\approx ' + K.fmt(f, 4) + '\\ \\text{N}\\)</div>';
  s += '<div class="verdict">' + (qa * qb === 0 ? 'إحدى الشحنتين صفر: لا قوة.' : (qa * qb > 0 ? 'الشحنتان متشابهتان: <b>تنافر</b>.' : 'الشحنتان مختلفتان: <b>تجاذب</b>.') + ' القوة على كل شحنة متساوية في المقدار ومتعاكسة في الاتجاه (القانون الثالث لنيوتن)، ومضاعفة المسافة تجعلها الربع.') + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
