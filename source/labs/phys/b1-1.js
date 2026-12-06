const { ctl, out, fig } = K.layout(root);
let V = 6, R = 12, closed = true;
const P = new K.Plot(fig, { xmin: 0, xmax: 20, ymin: 0, ymax: 12, bare: true, equal: true });
K.slider(ctl, { label: 'فرق جهد البطارية \\(V\\)', min: 0, max: 12, step: 0.5, value: V, fmt: v => v + ' V' }, v => { V = v; upd(); });
K.slider(ctl, { label: 'المقاومة \\(R\\)', min: 2, max: 60, step: 1, value: R, fmt: v => v + ' Ω' }, v => { R = v; upd(); });
K.check(ctl, 'المفتاح مغلق', closed, v => { closed = v; upd(); });
P.draw = p => {
  const I = closed ? V / R : 0, br = Math.min(1, I * V / 8);
  // الدائرة: مستطيل
  p.seg(1, 1, 1, 9, 'ink', { w: 2.5 }); p.seg(1, 9, 9, 9, 'ink', { w: 2.5 }); p.seg(9, 9, 9, 1, 'ink', { w: 2.5 }); p.seg(9, 1, 1, 1, 'ink', { w: 2.5 });
  // البطارية على الضلع الأيسر
  p.poly([[1, 4.6], [1, 5.4]], 'paper', { w: 5 });
  p.seg(0.2, 5.4, 1.8, 5.4, 'ink', { w: 3 }); p.seg(0.6, 4.6, 1.4, 4.6, 'ink', { w: 5 }); p.text(2.1, 5.6, '+', 'c2', { bold: true }); p.text(2.1, 4.4, '−', 'c3', { bold: true });
  // المقاوم المتعرج على الضلع العلوي
  const zz = []; for (let i = 0; i <= 8; i++) zz.push([3.5 + i * 0.4, 9 + (i % 2 ? 0.4 : -0.4) * (i > 0 && i < 8 ? 1 : 0)]); p.poly([[3.45, 9], [6.75, 9]], 'paper', { w: 5 }); p.poly(zz, 'c4', { w: 2.5 });
  p.text(5.1, 10, 'R', 'c4', { align: 'center', bold: true });
  // المصباح على الضلع الأيمن
  p.pt(9, 5, 'c5', { r: 14 + br * 6 }); const g = p.g; g.save(); g.globalAlpha = br * 0.6; g.fillStyle = '#ffd84d'; g.beginPath(); g.arc(p.X(9), p.Y(5), 34 * br + 1, 0, 6.3); g.fill(); g.restore();
  p.text(9, 5, '×', 'ink', { align: 'center', bold: true, size: 16 });
  // المفتاح أسفل
  if (closed) p.seg(4, 1, 6, 1, 'ink', { w: 2.5 }); else { p.poly([[4, 1], [6, 1]], 'paper', { w: 4 }); p.seg(4, 1, 5.8, 2.1, 'ink', { w: 2.5 }); }
  p.pt(4, 1, 'ink', { r: 3 }); p.pt(6, 1, 'ink', { r: 3 });
  // أسهم التيار الاصطلاحي
  if (I > 0) { p.seg(1, 6.5, 1, 8, 'c2', { w: 2, arrow: true }); p.seg(6.5, 9, 8, 9, 'c2', { w: 2, arrow: true }); p.seg(9, 3.5, 9, 2, 'c2', { w: 2, arrow: true }); }
  // منحنى I-V صغير
  const gx = v => 11.5 + v / 12 * 7.5, gy = i => 1.5 + i / 3 * 8;
  p.seg(gx(0), gy(0), gx(12.3), gy(0), 'axis', { w: 1.2, arrow: true }); p.seg(gx(0), gy(0), gx(0), gy(3.1), 'axis', { w: 1.2, arrow: true });
  p.text(gx(12), gy(0) - 0.5, 'V', 'mute', { align: 'center' }); p.text(gx(0) + 0.4, gy(3.05), 'I', 'mute');
  p.seg(gx(0), gy(0), gx(12), gy(Math.min(3, 12 / R)), 'c1', { w: 2.5 });
  p.pt(gx(V), gy(Math.min(3, V / R)), 'c2', { r: 6, ring: true });
};
function upd() {
  const I = closed ? V / R : 0;
  let s = '<div>\\(I = \\dfrac{V}{R} = \\dfrac{' + V + '}{' + R + '}\\)</div><div class="big">\\(I \\approx ' + K.fmt(I, 3) + '\\ \\text{A}\\)</div><div>\\(P = IV \\approx ' + K.fmt(I * V, 3) + '\\ \\text{W}\\)</div>';
  s += '<div class="verdict">' + (!closed ? 'الدائرة مفتوحة: لا تيار، فلا يضيء المصباح مهما كان فرق الجهد.' : 'التيار يتناسب طرديًّا مع فرق الجهد وعكسيًّا مع المقاومة؛ ميل الخط في منحنى I–V يساوي \\(1/R\\). السطوع يزداد بزيادة القدرة.') + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
