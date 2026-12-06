const { ctl, out, fig } = K.layout(root);
const MAT = { cu: ['النحاس (فلز)', 0], ge: ['الجرمانيوم', 0.7], si: ['السيليكون', 1.1], c: ['الماس (عازل)', 5.5] };
let mt = 'si', dop = 'none', T = 300;
const P = new K.Plot(fig, { xmin: 0, xmax: 12, ymin: -1, ymax: 10, bare: true });
K.select(ctl, { label: 'المادة', value: mt, options: Object.keys(MAT).map(k => [k, MAT[k][0] + (MAT[k][1] ? ' — ' + MAT[k][1] + ' eV' : '')]) }, a => { mt = a; upd(); });
K.seg(ctl, { label: 'التطعيم', value: dop, options: [['none', 'نقي'], ['n', 'النوع n'], ['p', 'النوع p']] }, a => { dop = a; upd(); });
K.slider(ctl, { label: 'درجة الحرارة \\(T\\)', min: 100, max: 600, step: 10, value: T, fmt: a => a + ' K' }, a => { T = a; upd(); });
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const kB = 8.617e-5;
function carriers() {
  const Eg = MAT[mt][1]; if (!Eg) return { e: 40, h: 0 };
  const x = Eg / (2 * kB * T), intr = Math.max(0, Math.min(30, Math.round(30 - 2 * (x - 9)))); // مقياس لوغاريتمي تقريبي
  const d = (mt === 'c') ? 0 : 14;
  return { e: Math.round(intr + (dop === 'n' ? d : 0)), h: Math.round(intr + (dop === 'p' ? d : 0)) };
}
P.draw = p => {
  const Eg = MAT[mt][1], top = 3.5, gapH = Math.min(5, Eg * 1.6), cb = top + (Eg ? gapH : -0.6);
  // حزمة التكافؤ
  p.poly([[1, 0.5], [11, 0.5], [11, top], [1, top]], 'c3', { close: true, fill: 'c3', alpha: 0.28, w: 1.2 }); p.text(6, 0, 'حزمة التكافؤ', 'c3', { align: 'center', size: 12, bold: true });
  p.poly([[1, cb], [11, cb], [11, cb + 2.8], [1, cb + 2.8]], 'c2', { close: true, fill: 'c2', alpha: 0.14, w: 1.2 }); p.text(6, cb + 3.3, 'حزمة التوصيل', 'c2', { align: 'center', size: 12, bold: true });
  if (Eg) { p.seg(11.5, top, 11.5, cb, 'ink', { w: 1.4, arrow: true }); p.text(11.3, (top + cb) / 2, Eg + ' eV', 'ink', { align: 'right', size: 11 }); }
  const R = rng(3), c = carriers();
  for (let i = 0; i < 60; i++) { const x = 1.3 + R() * 9.4, y = 0.8 + R() * (top - 1.1); p.pt(x, y, 'c3', { r: 3.5 }); }
  for (let i = 0; i < c.h; i++) { const x = 1.4 + R() * 9.2, y = 1 + R() * (top - 1.4); p.pt(x, y, 'paper', { r: 5 }); p.g.save(); p.g.strokeStyle = K.color('c2'); p.g.lineWidth = 1.8; p.g.beginPath(); p.g.arc(p.X(x), p.Y(y), 5, 0, 7); p.g.stroke(); p.g.restore(); }
  for (let i = 0; i < c.e; i++) { const x = 1.4 + R() * 9.2, y = cb + 0.3 + R() * 2.2; p.pt(x, y, 'c1', { r: 3.8 }); }
  if (Eg && dop === 'n' && mt !== 'c') { p.seg(1, cb - 0.25, 11, cb - 0.25, 'c1', { w: 1.2, dash: [4, 4] }); p.text(1, cb - 0.65, 'مستوى المانح', 'c1', { size: 10 }); }
  if (Eg && dop === 'p' && mt !== 'c') { p.seg(1, top + 0.25, 11, top + 0.25, 'c2', { w: 1.2, dash: [4, 4] }); p.text(1, top + 0.6, 'مستوى المستقبل', 'c2', { size: 10 }); }
};
function upd() {
  const Eg = MAT[mt][1], c = carriers();
  K.legend(P, [['c1', 'إلكترون حر'], ['c2', 'فجوة (ثقب)']]);
  let s = '<div>فجوة الطاقة \\(' + (Eg ? Eg + '\\ \\text{eV}' : '0') + '\\)، و \\(k_BT \\approx ' + (kB * T).toFixed(3) + '\\ \\text{eV}\\)</div>';
  s += '<div class="big">حاملات الشحنة الحرة (نسبيًّا): ' + (Eg ? c.e + c.h : 'كثيرة جدًّا') + '</div>';
  let v;
  if (!Eg) v = 'في الفلز الحزمة مملوءة جزئيًّا، فالإلكترونات حرة دائمًا والتوصيل ممتاز؛ وارتفاع الحرارة يزيد المقاومة بزيادة التصادمات.';
  else if (mt === 'c') v = 'الفجوة كبيرة جدًّا مقارنة بطاقة الحرارة \\(k_BT\\)، فلا تكاد الإلكترونات تعبرها: مادة عازلة.';
  else v = (dop === 'none' ? 'في شبه الموصل النقي كل إلكترون يعبر الفجوة يترك فجوة، فعدد الإلكترونات يساوي عدد الفجوات ويزداد بسرعة مع الحرارة.' : dop === 'n' ? 'المانح أضاف إلكترونات حرة كثيرة؛ فالإلكترونات هي الحاملات الغالبة.' : 'المستقبل أضاف فجوات كثيرة؛ فالفجوات هي الحاملات الغالبة.');
  s += '<div class="verdict">' + v + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
