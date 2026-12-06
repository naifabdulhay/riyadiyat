const { ctl, out, fig } = K.layout(root);
const PART = { e: ['إلكترون', -1.6e-19, 9.11e-31], p: ['بروتون', 1.6e-19, 1.67e-27] };
let pk = 'p', v = 2e6, B = 0.5, t = 0.6;
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -5, ymax: 5, bare: true, equal: true });
K.seg(ctl, { label: 'الجسيم', value: pk, options: [['p', 'بروتون (+)'], ['e', 'إلكترون (−)']] }, x => { pk = x; upd(); });
K.slider(ctl, { label: 'السرعة \\(v\\)', min: 0.5, max: 5, step: 0.5, value: v / 1e6, fmt: x => x + ' × 10⁶ m/s' }, x => { v = x * 1e6; upd(); });
K.slider(ctl, { label: 'المجال \\(B\\)', min: 0.1, max: 1, step: 0.05, value: B, fmt: x => x.toFixed(2) + ' T' }, x => { B = x; upd(); });
K.slider(ctl, { label: 'موضع الجسيم على المسار', min: 0, max: 1, step: 0.02, value: t, fmt: x => Math.round(x * 100) + '%' }, x => { t = x; upd(); });
P.draw = p => {
  for (let x = -5.5; x <= 5.5; x += 1.1) for (let y = -4.4; y <= 4.4; y += 1.1) { p.seg(x - 0.12, y - 0.12, x + 0.12, y + 0.12, 'mute', { w: 1 }); p.seg(x - 0.12, y + 0.12, x + 0.12, y - 0.12, 'mute', { w: 1 }); }
  const [, q, m] = PART[pk], r = m * v / (Math.abs(q) * B);
  const rs = pk === 'p' ? r / 0.025 * 0.8 : r / 1.4e-5 * 0.8; // مقياس رسم مختلف لكل جسيم
  const R = Math.min(4.5, Math.max(0.6, rs));
  // يبدأ الجسيم من (0, -R) متجهًا نحو +x؛ المجال داخل الشاشة: البروتون يدور عكس عقارب الساعة
  const sgn = q > 0 ? 1 : -1, cy = 0;
  p.param(th => R * Math.sin(th), th => cy - sgn * R * Math.cos(th) + 0, 0, 2 * Math.PI, sgn > 0 ? 'c2' : 'c3', { w: 2, dash: [5, 5] });
  const th = t * 2 * Math.PI, x = R * Math.sin(th), y = cy - sgn * R * Math.cos(th);
  const vx = Math.cos(th), vy = sgn * Math.sin(th);
  p.seg(x, y, x + 1.3 * vx, y + 1.3 * vy, 'c1', { w: 3, arrow: true });
  const fx = (0 - x) / R, fy = (cy - y) / R; p.seg(x, y, x + 1.3 * fx, y + 1.3 * fy, 'c4', { w: 3, arrow: true });
  p.pt(x, y, sgn > 0 ? 'c2' : 'c3', { r: 9 }); p.text(x, y, sgn > 0 ? '+' : '−', 'paper', { align: 'center', bold: true });
};
function upd() {
  const [name, q, m] = PART[pk], F = Math.abs(q) * v * B, r = m * v / (Math.abs(q) * B);
  K.legend(P, [['c1', 'السرعة v'], ['c4', 'القوة F'], ['mute', 'B داخل الشاشة']]);
  let s = '<div>\\(F = qvB = (1.6 \\times 10^{-19})(' + (v / 1e6) + ' \\times 10^6)(' + B.toFixed(2) + ')\\)</div><div class="big">\\(F \\approx ' + K.fmt(F * 1e13, 3) + ' \\times 10^{-13}\\ \\text{N}\\)</div>';
  s += '<div>نصف قطر المسار \\(r = \\dfrac{mv}{|q|B} \\approx ' + (r > 0.01 ? K.fmt(r * 100, 3) + '\\ \\text{cm}' : K.fmt(r * 1000, 3) + '\\ \\text{mm}') + '\\) <small>(للاستزادة)</small></div>';
  s += '<div class="verdict">القوة عمودية دائمًا على السرعة وتتجه نحو مركز المسار، فتدير الجسيم دون أن تغيّر مقدار سرعته. ' + name + (q > 0 ? ' يدور عكس عقارب الساعة' : ' يدور مع عقارب الساعة') + '، والمجال الأقوى يعطي مسارًا أصغر.</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
