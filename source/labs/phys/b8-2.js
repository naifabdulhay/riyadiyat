const { ctl, out, fig } = K.layout(root);
let V = 5, R = 430, view = 'circ';
const Vd = 2.0; // جهد تشغيل LED أحمر تقريبًا؛ وللسيليكون 0.7 V
let typ = 'si';
const VON = () => typ === 'si' ? 0.7 : Vd;
const P = new K.Plot(fig, { xmin: 0, xmax: 12, ymin: 0, ymax: 9, bare: true, equal: true });
K.seg(ctl, { label: 'العرض', value: view, options: [['circ', 'الدائرة'], ['iv', 'منحنى I–V']] }, a => { view = a; upd(); });
K.seg(ctl, { label: 'الثنائي', value: typ, options: [['si', 'ثنائي سيليكون (0.7 V)'], ['led', 'LED أحمر (2.0 V)']] }, a => { typ = a; upd(); });
K.slider(ctl, { label: 'جهد المصدر \\(V\\)', min: -6, max: 9, step: 0.1, value: V, fmt: a => a.toFixed(1) + ' V' }, a => { V = a; upd(); });
K.slider(ctl, { label: 'المقاومة \\(R\\)', min: 100, max: 1000, step: 10, value: R, fmt: a => a + ' Ω' }, a => { R = a; upd(); });
const I = () => V > VON() ? (V - VON()) / R : 0;
function circ(p) {
  const i = I(), on = i > 0;
  p.seg(1, 1, 1, 3.6, 'ink', { w: 2.5 }); p.seg(1, 5.4, 1, 8, 'ink', { w: 2.5 });
  const pos = V >= 0; p.seg(0.3, 5.4, 1.7, 5.4, 'ink', { w: pos ? 3 : 5 }); p.seg(0.6, 3.6, 1.4, 3.6, 'ink', { w: pos ? 5 : 3 });
  p.text(2.1, 4.5, Math.abs(V).toFixed(1) + ' V', 'ink', { size: 12 }); p.text(0.3, 6.1, pos ? '+' : '−', 'c2', { bold: true }); p.text(0.3, 2.9, pos ? '−' : '+', 'c3', { bold: true });
  p.seg(1, 8, 4, 8, 'ink', { w: 2.5 }); const pts = [[4, 8]]; for (let k = 1; k < 8; k++) pts.push([4 + k * 0.4, 8 + (k % 2 ? 0.3 : -0.3)]); pts.push([7.2, 8]); p.poly(pts, 'c4', { w: 2.5 }); p.text(5.6, 8.7, R + ' Ω', 'c4', { align: 'center', size: 12 });
  p.seg(7.2, 8, 10, 8, 'ink', { w: 2.5 }); p.seg(10, 8, 10, 5.6, 'ink', { w: 2.5 });
  // رمز الثنائي (المثلث يشير إلى الأسفل: الأنود في الأعلى)
  const col = typ === 'led' ? (on ? 'c2' : 'mute') : 'ink';
  p.poly([[9.3, 5.6], [10.7, 5.6], [10, 4.4]], col, { close: true, fill: col, alpha: typ === 'led' && on ? 0.9 : 0.25, w: 2 }); p.seg(9.3, 4.4, 10.7, 4.4, col, { w: 3 });
  if (typ === 'led' && on) { const g = Math.min(1, i / 0.012); for (let k = 0; k < 6; k++) { const a = -0.6 + k * 0.25; p.seg(10.9, 5, 10.9 + (0.6 + g) * Math.cos(a), 5 + (0.6 + g) * Math.sin(a), 'c2', { w: 2 }); } }
  p.text(8.9, 5.3, 'p', 'mute', { align: 'right', size: 11 }); p.text(8.9, 4.5, 'n', 'mute', { align: 'right', size: 11 });
  p.seg(10, 4.4, 10, 1, 'ink', { w: 2.5 }); p.seg(10, 1, 1, 1, 'ink', { w: 2.5 });
  if (on) p.seg(6.5, 1.5, 4.5, 1.5, 'c1', { w: 3, arrow: true });
}
function iv(p) {
  p.fn(v => v > VON() ? (v - VON()) / R * 1000 : 0, 'c1', { w: 3 });
  p.pt(V, I() * 1000, 'c2', { r: 6 });
}
function upd() {
  if (view === 'circ') { P.set({ xmin: 0, xmax: 12, ymin: 0, ymax: 9.5, bare: true, equal: true }); P.draw = circ; }
  else { P.set({ xmin: -6, xmax: 9, ymin: -3, ymax: 35, bare: false, equal: false, xlab: 'V (V)', ylab: 'I (mA)', xstep: 1, ystep: 5 }); P.draw = iv; }
  const i = I(), bias = V >= 0 ? 'أمامي' : 'عكسي';
  let s = '<div>الانحياز: <b>' + bias + '</b></div>';
  s += '<div class="big">' + (i > 0 ? '\\(I = \\dfrac{' + V.toFixed(1) + ' - ' + VON() + '}{' + R + '} \\approx ' + (i * 1000).toFixed(1) + '\\ \\text{mA}\\)' : '\\(I \\approx 0\\)') + '</div>';
  s += '<div class="verdict">' + (V < 0 ? 'في الانحياز العكسي تتسع طبقة الاستنزاف فلا يمر تيار تقريبًا.' : i > 0 ? 'تجاوز الجهد جهد التشغيل فضاقت طبقة الاستنزاف ومرّ التيار' + (typ === 'led' ? ' وأضاء الـLED.' : '.') : 'الانحياز أمامي لكن الجهد أقل من جهد التشغيل (' + VON() + ' V)، فالتيار صغير جدًّا.') + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
