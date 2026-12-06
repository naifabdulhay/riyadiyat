const { ctl, out, fig } = K.layout(root);
let mode = 'pend', l = 1, g = 9.8, m = 1, k = 40, t = 0, A = 1;
const P = new K.Plot(fig, { xmin: 0, xmax: 16, ymin: -5.5, ymax: 5.5, bare: true });
const gp = K.el('div', 'grp'), gs = K.el('div', 'grp');
K.seg(ctl, { label: 'الجسم المهتز', value: mode, options: [['pend', 'بندول بسيط'], ['spring', 'كتلة ونابض']] }, v => { mode = v; gp.hidden = v !== 'pend'; gs.hidden = v !== 'spring'; upd(); });
ctl.appendChild(gp); ctl.appendChild(gs); gs.hidden = true;
K.slider(gp, { label: 'طول الخيط \\(l\\)', min: 0.25, max: 4, step: 0.25, value: l, fmt: v => v + ' m' }, v => { l = v; upd(); });
K.select(gp, { label: 'المكان', value: '9.8', options: [['9.8', 'الأرض (9.8 m/s²)'], ['1.6', 'القمر (1.6 m/s²)'], ['24.8', 'المشتري (24.8 m/s²)']] }, v => { g = +v; upd(); });
K.slider(gs, { label: 'الكتلة \\(m\\)', min: 0.25, max: 4, step: 0.25, value: m, fmt: v => v + ' kg' }, v => { m = v; upd(); });
K.slider(gs, { label: 'ثابت النابض \\(k\\)', min: 10, max: 160, step: 10, value: k, fmt: v => v + ' N/m' }, v => { k = v; upd(); });
K.slider(ctl, { label: 'السعة', min: 0.4, max: 1, step: 0.1, value: A, fmt: v => Math.round(v * 100) + '%' }, v => { A = v; upd(); });
K.slider(ctl, { label: 'الزمن \\(t\\)', min: 0, max: 10, step: 0.05, value: t, fmt: v => v.toFixed(2) + ' s' }, v => { t = v; upd(); });
const per = () => mode === 'pend' ? 2 * Math.PI * Math.sqrt(l / g) : 2 * Math.PI * Math.sqrt(m / k);
P.draw = p => {
  const T = per(), x = A * Math.cos(2 * Math.PI * t / T);
  if (mode === 'pend') {
    const L = 1.2 + l / 4 * 3.4, th = x * 0.45;
    p.seg(0.6, 4.8, 3.8, 4.8, 'ink', { w: 3 });
    const bx = 2.2 + L * Math.sin(th), by = 4.8 - L * Math.cos(th);
    p.seg(2.2, 4.8, 2.2, 4.8 - L, 'mute', { w: 1, dash: [4, 4] });
    p.seg(2.2, 4.8, bx, by, 'ink', { w: 2 }); p.pt(bx, by, 'c2', { r: 11 });
  } else {
    const y0 = 0, yy = y0 - x * 1.6, top = 4.8;
    p.seg(0.8, top, 3.6, top, 'ink', { w: 3 });
    const pts = []; const n = 14; for (let i = 0; i <= n; i++) { const yv = top - (top - (yy + 0.6)) * i / n; pts.push([2.2 + (i % 2 ? 0.35 : -0.35) * (i > 0 && i < n ? 1 : 0), yv]); } p.poly(pts, 'c1', { w: 2 });
    const s = 0.4 + Math.sqrt(m) * 0.25; p.poly([[2.2 - s, yy + 0.6], [2.2 + s, yy + 0.6], [2.2 + s, yy - 0.6 * 0 - 0.2], [2.2 - s, yy - 0.2]], 'c2', { close: true, fill: 'c2', alpha: 0.6 });
    p.seg(0.6, y0, 3.8, y0, 'mute', { w: 1, dash: [4, 4] });
  }
  // الرسم البياني x-t
  const gx = t2 => 5 + t2 / 10 * 10.6, gy = v => v * 3.8;
  p.seg(5, 0, 15.8, 0, 'axis', { w: 1.2 }); p.seg(5, -4.6, 5, 4.6, 'axis', { w: 1.2 });
  for (let s = 0; s <= 10; s += 2) { p.seg(gx(s), -0.12, gx(s), 0.12, 'axis', { w: 1 }); p.text(gx(s), -0.5, String(s), 'mute', { align: 'center', size: 11 }); }
  p.text(15.6, 0.5, 't (s)', 'mute', { align: 'right', size: 11 }); p.text(5.2, 4.9, 'الإزاحة', 'mute', { size: 11 });
  const pts = []; for (let i = 0; i <= 400; i++) { const tt = i / 40; pts.push([gx(tt), gy(A * Math.cos(2 * Math.PI * tt / T))]); } p.poly(pts, 'c1', { w: 2.6 });
  if (T <= 10) { p.seg(gx(0), 4.3, gx(T), 4.3, 'c4', { w: 2, arrow: true }); p.text(gx(T / 2), 4.75, 'T', 'c4', { align: 'center', bold: true }); }
  p.seg(gx(t), -4.4, gx(t), 4.4, 'c2', { w: 1, dash: [3, 4] }); p.pt(gx(t), gy(x), 'c2', { r: 6, ring: true });
};
function upd() {
  const T = per();
  let s = mode === 'pend' ? '<div>\\(T = 2\\pi\\sqrt{\\dfrac{l}{g}} = 2\\pi\\sqrt{\\dfrac{' + l + '}{' + g + '}}\\)</div>' : '<div>\\(T = 2\\pi\\sqrt{\\dfrac{m}{k}} = 2\\pi\\sqrt{\\dfrac{' + m + '}{' + k + '}}\\) <small>(للاستزادة)</small></div>';
  s += '<div class="big">\\(T \\approx ' + K.fmt(T, 3) + '\\ \\text{s}\\)</div><div>التردد \\(f = 1/T \\approx ' + K.fmt(1 / T, 3) + '\\ \\text{Hz}\\)</div>';
  const v = mode === 'pend' ? 'الزمن الدوري يزداد بزيادة الطول ويقل بزيادة الجاذبية، ولا يتغير بتغيير السعة: جرّب شريط السعة.' : 'الكتلة الأكبر أبطأ اهتزازًا، والنابض الأصلب (k أكبر) أسرع. أقصى قوة إرجاع عند أقصى إزاحة، وأكبر سرعة عند موضع الاتزان.';
  s += '<div class="verdict">' + v + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
