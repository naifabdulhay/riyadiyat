const { ctl, out, fig } = K.layout(root);
const FS = {
  a: { tex: 'f(x) = 0.25x^3 - 3x', f: x => 0.25 * x ** 3 - 3 * x, view: [-6, 6, -9, 9] },
  b: { tex: 'f(x) = -0.5x^2 + 2x + 3', f: x => -0.5 * x * x + 2 * x + 3, view: [-4, 8, -6, 8] },
  c: { tex: 'f(x) = 0.1x^4 - 1.6x^2 + 2', f: x => 0.1 * x ** 4 - 1.6 * x * x + 2, view: [-6, 6, -7, 8] }
};
let key = 'a', x1 = -3, x2 = 1;
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -9, ymax: 9 });
K.seg(ctl, { label: 'اختر الدالة', value: key, options: Object.keys(FS).map(k => [k, '\\(' + FS[k].tex + '\\)']) }, v => { key = v; const w = FS[v].view; P.set({ xmin: w[0], xmax: w[1], ymin: w[2], ymax: w[3] }); clamp(); upd(); });
const s1 = K.slider(ctl, { label: 'النقطة الأولى \\(x_1\\)', min: -6, max: 8, step: 0.1, value: x1 }, v => { x1 = v; upd(); });
const s2 = K.slider(ctl, { label: 'النقطة الثانية \\(x_2\\)', min: -6, max: 8, step: 0.1, value: x2 }, v => { x2 = v; upd(); });
const F = () => FS[key].f;
function clamp() { const w = FS[key].view; x1 = Math.min(Math.max(x1, w[0]), w[1]); x2 = Math.min(Math.max(x2, w[0]), w[1]); s1.v = x1; s2.v = x2; }
P.drags = [
  { x: () => x1, y: () => F()(x1), move: x => { x1 = Math.round(x * 10) / 10; clamp(); upd(); } },
  { x: () => x2, y: () => F()(x2), move: x => { x2 = Math.round(x * 10) / 10; clamp(); upd(); } }
];
function crit() { // نقاط تغيّر الإشارة لمعدل التغير اللحظي
  const f = F(), d = x => (f(x + 1e-5) - f(x - 1e-5)) / 2e-5, w = FS[key].view, r = []; let px = w[0], pv = d(px);
  for (let i = 1; i <= 2000; i++) { const x = w[0] + (w[1] - w[0]) * i / 2000, v = d(x); if (pv * v < 0) { let lo = px, hi = x; for (let k = 0; k < 50; k++) { const m = (lo + hi) / 2; if (d(lo) * d(m) <= 0) hi = m; else lo = m; } const c = (lo + hi) / 2; r.push({ x: c, y: f(c), max: pv > 0 }); } px = x; pv = v; }
  return r;
}
const num = v => K.fmt(Math.abs(v) < 0.005 ? 0 : v, 2);
P.draw = p => {
  const f = F(), cs = crit(), w = FS[key].view; const edges = [w[0]].concat(cs.map(c => c.x), [w[1]]);
  for (let i = 0; i < edges.length - 1; i++) { const m = (edges[i] + edges[i + 1]) / 2; const inc = f(m + 1e-4) > f(m - 1e-4); p.band(edges[i], edges[i + 1], inc ? 'c1' : 'c2', 0.07); }
  p.fn(f, 'c1', { w: 3 });
  const y1 = f(x1), y2 = f(x2);
  if (Math.abs(x2 - x1) > 1e-9) { p.line(x1, y1, x2, y2, 'c3', { w: 2.2, dash: [8, 6] }); p.seg(x1, y1, x2, y1, 'mute', { w: 1.5 }); p.seg(x2, y1, x2, y2, 'mute', { w: 1.5 });
    p.text((x1 + x2) / 2, y1, 'Δx = ' + num(x2 - x1), 'mute', { dy: 14, align: 'center', size: 13 }); p.text(x2, (y1 + y2) / 2, 'Δy = ' + num(y2 - y1), 'mute', { dx: 8, size: 13 }); }
  cs.forEach(c => p.pt(c.x, c.y, c.max ? 'c5' : 'c4', { r: 5.5, label: '(' + num(c.x) + ', ' + num(c.y) + ')', lc: c.max ? 'c5' : 'c4', dy: c.max ? -14 : 16 }));
  p.pt(x1, y1, 'c2', { r: 7, ring: true }); p.pt(x2, y2, 'c3', { r: 7, ring: true });
};
function upd() {
  const f = F(), y1 = f(x1), y2 = f(x2), cs = crit(); const w = FS[key].view;
  const edges = [-Infinity].concat(cs.map(c => c.x), [Infinity]); const inc = [], dec = [];
  for (let i = 0; i < edges.length - 1; i++) { const a = Math.max(edges[i], w[0]), b = Math.min(edges[i + 1], w[1]); const m = (a + b) / 2; const I = '(' + (edges[i] === -Infinity ? '-\\infty' : num(edges[i])) + ', ' + (edges[i + 1] === Infinity ? '\\infty' : num(edges[i + 1])) + ')'; (f(m + 1e-4) > f(m - 1e-4) ? inc : dec).push(I); }
  K.legend(P, [['c1', 'f(x)'], ['c3', '\\text{secant}']]);
  let h = '<h4>متوسط معدل التغير على \\([' + num(Math.min(x1, x2)) + ', ' + num(Math.max(x1, x2)) + ']\\)</h4>';
  if (Math.abs(x2 - x1) < 1e-9) h += '<div>اختر نقطتين مختلفتين.</div>';
  else { const r = (y2 - y1) / (x2 - x1); h += '<div>\\(\\dfrac{f(' + num(x2) + ') - f(' + num(x1) + ')}{' + num(x2) + ' - (' + num(x1) + ')} = \\dfrac{' + num(y2) + ' - (' + num(y1) + ')}{' + num(x2 - x1) + '}\\)</div><div class="big">\\(= ' + num(r) + '\\)</div>';
    h += '<div>' + (Math.abs(r) < 0.005 ? 'القاطع أفقي: قيمتا الدالة عند الطرفين متساويتان.' : r > 0 ? 'القاطع صاعد: الدالة تزداد <b>في المتوسط</b> على هذه الفترة.' : 'القاطع هابط: الدالة تتناقص <b>في المتوسط</b> على هذه الفترة.') + '</div>'; }
  h += '<h4 style="margin-top:8px">سلوك الدالة</h4><div>متزايدة: ' + (inc.map(i => '\\(' + i + '\\)').join(' و ') || '—') + '</div><div>متناقصة: ' + (dec.map(i => '\\(' + i + '\\)').join(' و ') || '—') + '</div>';
  h += '<div class="verdict">' + (cs.length ? cs.map(c => (c.max ? 'عظمى محلية ' : 'صغرى محلية ') + '\\(' + num(c.y) + '\\) عند \\(x = ' + num(c.x) + '\\)').join('<br>') : 'لا قيم قصوى محلية.') + '</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
