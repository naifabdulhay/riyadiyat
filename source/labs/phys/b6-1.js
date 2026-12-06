const { ctl, out, fig } = K.layout(root);
const MET = { cs: ['السيزيوم', 2.1], na: ['الصوديوم', 2.3], ca: ['الكالسيوم', 2.9], zn: ['الخارصين', 4.3] };
let mt = 'na', lam = 400, In = 5, view = 'scene';
const P = new K.Plot(fig, { xmin: 0, xmax: 12, ymin: 0, ymax: 8, bare: true, equal: true });
K.seg(ctl, { label: 'العرض', value: view, options: [['scene', 'التجربة'], ['graph', 'الرسم البياني KE–f']] }, a => { view = a; upd(); });
K.select(ctl, { label: 'الفلز', value: mt, options: Object.keys(MET).map(k => [k, MET[k][0] + ' (W = ' + MET[k][1] + ' eV)']) }, a => { mt = a; upd(); });
K.slider(ctl, { label: 'الطول الموجي \\(\\lambda\\)', min: 150, max: 750, step: 5, value: lam, fmt: a => a + ' nm' }, a => { lam = a; upd(); });
K.slider(ctl, { label: 'شدة الضوء', min: 1, max: 10, step: 1, value: In }, a => { In = a; upd(); });
function wl(l) { // لون تقريبي للطول الموجي
  if (l < 380) return '#7b3fa0'; if (l > 700) return '#8b1a1a';
  const s = [[380, [120, 0, 200]], [440, [40, 40, 255]], [490, [0, 180, 220]], [510, [0, 190, 60]], [580, [230, 210, 0]], [645, [255, 60, 0]], [700, [200, 0, 0]]];
  for (let i = 0; i < s.length - 1; i++) if (l <= s[i + 1][0]) { const t = (l - s[i][0]) / (s[i + 1][0] - s[i][0]); const c = s[i][1].map((a, j) => Math.round(a + (s[i + 1][1][j] - a) * t)); return 'rgb(' + c + ')'; }
  return '#c00';
}
function scene(p) {
  const E = 1240 / lam, W = MET[mt][1], KE = E - W, col = wl(lam);
  p.poly([[1, 1], [3, 1], [3, 7], [1, 7]], 'mute', { close: true, fill: 'mute', alpha: 0.6, w: 1.5 }); p.text(2, 7.6, MET[mt][0], 'ink', { align: 'center', size: 12, bold: true });
  const g = p.g; g.save(); g.strokeStyle = col; g.lineWidth = 2.2;
  for (let k = 0; k < Math.min(In, 8); k++) { const y0 = 7.6 - k * 0.45; g.beginPath(); for (let i = 0; i <= 60; i++) { const x = 11 - i * 0.13, y = y0 - i * 0.07 + 0.12 * Math.sin(i * 1.2 * 600 / lam); const px = p.X(x), py = p.Y(y); i ? g.lineTo(px, py) : g.moveTo(px, py); } g.stroke(); }
  g.restore();
  if (KE > 0) { const n = In, len = 0.8 + Math.sqrt(KE) * 1.4; for (let k = 0; k < n; k++) { const y = 1.6 + k * 5 / Math.max(1, n - 1) * 0.95; p.pt(3.3, y, 'c3', { r: 4 }); p.seg(3.3, y, 3.3 + len, y - 0.15, 'c3', { w: 2, arrow: true }); } }
  else p.text(5.6, 1.4, 'لا تتحرر إلكترونات', 'c2', { align: 'center', size: 13, bold: true });
}
function graph(p) {
  const h = 4.136e-15;
  Object.keys(MET).forEach((k, i) => { const W = MET[k][1], f0 = W / h / 1e14; p.fn(f => h * f * 1e14 - W, k === mt ? 'c1' : 'mute', { w: k === mt ? 3 : 1.4, from: f0, to: 20 }); p.text(f0, -0.3 - 0.35 * (i % 2), MET[k][0], k === mt ? 'c1' : 'mute', { align: 'center', size: 10 }); });
  const f = 3e17 / lam / 1e14, KE = h * f * 1e14 - MET[mt][1];
  p.seg(f, 0, f, Math.max(0, KE), 'c2', { w: 1.5, dash: [4, 4] }); p.pt(f, Math.max(0, KE), 'c2', { r: 6 });
}
function upd() {
  const E = 1240 / lam, W = MET[mt][1], KE = E - W, f = 3e8 / (lam * 1e-9);
  if (view === 'scene') { P.set({ xmin: 0, xmax: 12, ymin: 0, ymax: 8, bare: true, equal: true }); P.draw = scene; }
  else { P.set({ xmin: 0, xmax: 20, ymin: -1, ymax: 6, bare: false, equal: false, xlab: 'f (10¹⁴ Hz)', ylab: 'KE (eV)', xstep: 2, ystep: 1 }); P.draw = graph; }
  let s = '<div>\\(f = ' + K.fmt(f / 1e14, 3) + ' \\times 10^{14}\\ \\text{Hz}\\)، \\(E = \\dfrac{1240}{' + lam + '} \\approx ' + E.toFixed(2) + '\\ \\text{eV}\\)</div>';
  s += '<div class="big">' + (KE > 0 ? '\\(KE = ' + E.toFixed(2) + ' - ' + W + ' = ' + KE.toFixed(2) + '\\ \\text{eV}\\)' : 'لا انبعاث') + '</div>';
  s += '<div>طول موجة العتبة لهذا الفلز \\(\\lambda_0 = \\dfrac{1240}{' + W + '} \\approx ' + Math.round(1240 / W) + '\\ \\text{nm}\\)</div>';
  s += '<div class="verdict">' + (KE > 0 ? 'طاقة الفوتون أكبر من اقتران الشغل. زيادة الشدة تزيد عدد الإلكترونات فقط، وتقصير الطول الموجي يزيد طاقتها.' : 'طاقة الفوتون أقل من اقتران الشغل؛ زيادة الشدة لا تفيد، فكل إلكترون يمتص فوتونًا واحدًا. قصّر الطول الموجي.') + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
