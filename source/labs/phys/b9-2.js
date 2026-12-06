const { ctl, out, fig } = K.layout(root);
const ISO = { i131: ['اليود 131', 8.02, 'يوم'], rn222: ['الرادون 222', 3.82, 'يوم'], co60: ['الكوبالت 60', 5.27, 'سنة'], c14: ['الكربون 14', 5730, 'سنة'] };
let iso = 'i131', m0 = 80, k = 1.0; // k = t / T
const P = new K.Plot(fig, { xmin: 0, xmax: 20, ymin: 0, ymax: 10, bare: true });
K.select(ctl, { label: 'النظير', value: iso, options: Object.keys(ISO).map(a => [a, ISO[a][0] + ' (T = ' + ISO[a][1] + ' ' + ISO[a][2] + ')']) }, a => { iso = a; upd(); });
K.slider(ctl, { label: 'الكتلة الابتدائية', min: 10, max: 200, step: 10, value: m0, fmt: a => a + ' g' }, a => { m0 = a; upd(); });
K.slider(ctl, { label: 'الزمن (بأعمار النصف)', min: 0, max: 6, step: 0.1, value: k, fmt: a => a.toFixed(1) + ' T' }, a => { k = a; upd(); });
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const life = (() => { const R = rng(5); return Array.from({ length: 100 }, () => -Math.log(1 - R()) / Math.LN2); })(); // أعمار عشوائية بوحدة T
P.draw = p => {
  // المنحنى في النصف الأيسر
  const X0 = 0.8, W = 9, H = 8.5, Y0 = 0.8;
  p.seg(X0, Y0, X0 + W, Y0, 'ink', { w: 1.4, arrow: true }); p.seg(X0, Y0, X0, Y0 + H, 'ink', { w: 1.4, arrow: true });
  for (let j = 1; j <= 6; j++) { const x = X0 + j / 6 * (W - 0.4); p.seg(x, Y0 - 0.12, x, Y0 + 0.12, 'ink', { w: 1 }); p.text(x, Y0 - 0.5, j + 'T', 'mute', { align: 'center', size: 10 }); }
  [1, 0.5, 0.25, 0.125].forEach(f => { const y = Y0 + f * (H - 0.8); p.seg(X0, y, X0 + W - 0.4, y, 'grid', { w: 1, dash: [3, 4] }); p.text(X0 - 0.15, y, (m0 * f) + '', 'mute', { align: 'right', size: 10 }); });
  const g = p.g; g.save(); g.strokeStyle = K.color('c1'); g.lineWidth = 2.6; g.beginPath();
  for (let i = 0; i <= 200; i++) { const t = 6 * i / 200, x = X0 + t / 6 * (W - 0.4), y = Y0 + Math.pow(0.5, t) * (H - 0.8); i ? g.lineTo(p.X(x), p.Y(y)) : g.moveTo(p.X(x), p.Y(y)); } g.stroke(); g.restore();
  const xk = X0 + k / 6 * (W - 0.4), yk = Y0 + Math.pow(0.5, k) * (H - 0.8); p.seg(xk, Y0, xk, yk, 'c2', { w: 1.4, dash: [4, 4] }); p.pt(xk, yk, 'c2', { r: 6 });
  // شبكة 100 نواة في النصف الأيمن
  for (let i = 0; i < 100; i++) { const cx = 11 + (i % 10) * 0.85, cy = 8.8 - Math.floor(i / 10) * 0.85; const alive = life[i] > k; p.pt(cx, cy, alive ? 'c4' : 'mute', { r: alive ? 6 : 3.5 }); }
};
function upd() {
  const T = ISO[iso][1], u = ISO[iso][2], t = k * T, m = m0 * Math.pow(0.5, k), alive = life.filter(a => a > k).length;
  K.legend(P, [['c4', 'نواة لم تتحلل'], ['mute', 'تحللت']]);
  let s = '<div>\\(t = ' + k.toFixed(1) + 'T \\approx ' + K.fmt(t, 4) + '\\) ' + u + '</div>';
  s += '<div class="big">\\(m = ' + m0 + ' \\times \\left(\\tfrac12\\right)^{' + k.toFixed(1) + '} \\approx ' + K.fmt(m, 3) + '\\ \\text{g}\\)</div>';
  s += '<div>في الشبكة: بقي \\(' + alive + '\\) من \\(100\\) نواة (المتوقع \\(\\approx ' + Math.round(100 * Math.pow(0.5, k)) + '\\))</div>';
  s += '<div class="verdict">لا نعرف متى تتحلل نواة بعينها، لكن نصف العدد تقريبًا يتحلل كل عمر نصف. والمنحنى يقترب من الصفر دون أن يبلغه.</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
