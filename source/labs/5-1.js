const { ctl, out, fig } = K.layout(root);
let A = { m: 4, t: 20 }, Bv = { m: 3, t: 100 }, mode = 'tri', k = 1;
const P = new K.Plot(fig, { xmin: -8, xmax: 8, ymin: -6, ymax: 9, equal: true });
const R = d => d * Math.PI / 180, f = v => K.fmt(Math.abs(v) < 1e-9 ? 0 : v, 2);
K.seg(ctl, { label: 'العملية', value: mode, options: [['tri', 'جمع: قاعدة المثلث'], ['par', 'جمع: متوازي الأضلاع'], ['sub', 'طرح \\(\\vec a - \\vec b\\)']] }, v => { mode = v; upd(); });
const sa = K.slider(ctl, { label: 'طول \\(\\vec a\\)', min: 0, max: 7, step: 0.5, value: A.m }, v => { A.m = v; upd(); });
const ta = K.slider(ctl, { label: 'زاوية \\(\\vec a\\)', min: 0, max: 360, step: 5, value: A.t, fmt: v => v + '°' }, v => { A.t = v; upd(); });
const sb = K.slider(ctl, { label: 'طول \\(\\vec b\\)', min: 0, max: 7, step: 0.5, value: Bv.m }, v => { Bv.m = v; upd(); });
const tb = K.slider(ctl, { label: 'زاوية \\(\\vec b\\)', min: 0, max: 360, step: 5, value: Bv.t, fmt: v => v + '°' }, v => { Bv.t = v; upd(); });
K.slider(ctl, { label: 'اضرب \\(\\vec a\\) في العدد \\(k\\)', min: -2, max: 2, step: 0.5, value: k }, v => { k = v; upd(); });
const comp = o => [o.m * Math.cos(R(o.t)), o.m * Math.sin(R(o.t))];
function setFrom(o, x, y, s1, s2) { o.m = Math.min(7, Math.round(Math.hypot(x, y) * 2) / 2); let t = Math.atan2(y, x) * 180 / Math.PI; if (t < 0) t += 360; o.t = Math.round(t / 5) * 5 % 360; s1.v = o.m; s2.v = o.t; upd(); }
P.drags = [
  { x: () => k * comp(A)[0], y: () => k * comp(A)[1], move: (x, y) => { if (k === 0) return; setFrom(A, x / k, y / k, sa, ta); } },
  { x: () => mode === 'tri' ? k * comp(A)[0] + comp(Bv)[0] : comp(Bv)[0], y: () => mode === 'tri' ? k * comp(A)[1] + comp(Bv)[1] : comp(Bv)[1], move: (x, y) => { const base = mode === 'tri' ? [k * comp(A)[0], k * comp(A)[1]] : [0, 0]; setFrom(Bv, x - base[0], y - base[1], sb, tb); } }
];
P.draw = p => {
  const a = comp(A).map(v => v * k), b = comp(Bv), s = mode === 'sub' ? -1 : 1, r = [a[0] + s * b[0], a[1] + s * b[1]];
  if (mode === 'par') { p.seg(a[0], a[1], r[0], r[1], 'mute', { dash: [5, 5], w: 1.4 }); p.seg(b[0], b[1], r[0], r[1], 'mute', { dash: [5, 5], w: 1.4 }); p.seg(0, 0, b[0], b[1], 'c3', { w: 3, arrow: true }); }
  else if (mode === 'tri') { p.seg(a[0], a[1], a[0] + b[0], a[1] + b[1], 'c3', { w: 3, arrow: true }); }
  else { p.seg(0, 0, b[0], b[1], 'c3', { w: 2, arrow: true, dash: [5, 4] }); p.seg(a[0], a[1], r[0], r[1], 'c4', { w: 3, arrow: true }); }
  p.seg(0, 0, a[0], a[1], 'c1', { w: 3, arrow: true });
  p.seg(0, 0, r[0], 0, 'c5', { w: 1.6, dash: [3, 4] }); p.seg(r[0], 0, r[0], r[1], 'c5', { w: 1.6, dash: [3, 4] });
  if (Math.hypot(r[0], r[1]) > 0.01) p.seg(0, 0, r[0], r[1], 'c2', { w: 3.4, arrow: true });
  p.pt(0, 0, 'ink', { r: 4 });
};
function upd() {
  const a = comp(A).map(v => v * k), b = comp(Bv), s = mode === 'sub' ? -1 : 1, r = [a[0] + s * b[0], a[1] + s * b[1]];
  const mag = Math.hypot(r[0], r[1]); let ang = Math.atan2(r[1], r[0]) * 180 / Math.PI; if (ang < 0) ang += 360;
  const items = [['c1', k === 1 ? '\\vec a' : k + '\\vec a'], ['c3', '\\vec b']]; if (mode === 'sub') items.push(['c4', '-\\vec b']); items.push(['c2', mode === 'sub' ? '\\vec a - \\vec b' : '\\vec a + \\vec b']);
  K.legend(P, items);
  const op = mode === 'sub' ? '-' : '+';
  let h = '<h4>المحصلة \\(' + (k === 1 ? '' : k) + '\\vec a ' + op + ' \\vec b\\)</h4>';
  h += '<div class="tbl-out"><table class="t"><thead><tr><th></th><th>الأفقية</th><th>الرأسية</th></tr></thead><tbody>' +
    '<tr><td>\\(' + (k === 1 ? '' : k) + '\\vec a\\)</td><td>\\(' + f(a[0]) + '\\)</td><td>\\(' + f(a[1]) + '\\)</td></tr>' +
    '<tr><td>\\(' + (mode === 'sub' ? '-' : '') + '\\vec b\\)</td><td>\\(' + f(s * b[0]) + '\\)</td><td>\\(' + f(s * b[1]) + '\\)</td></tr>' +
    '<tr><td>المحصلة</td><td>\\(' + f(r[0]) + '\\)</td><td>\\(' + f(r[1]) + '\\)</td></tr></tbody></table></div>';
  h += '<div class="big" style="font-size:19px">الطول \\(\\approx ' + f(mag) + '\\)' + (mag > 0.01 ? '، الزاوية \\(\\approx ' + K.fmt(ang, 1) + '^\\circ\\)' : '') + '</div>';
  h += '<div class="verdict">' + (mag < 0.01 ? 'المحصلة هي <b>المتجه الصفري</b>: المتجهان متعاكسان ولهما الطول نفسه.' : 'نجمع المركبات الأفقية معًا والرأسية معًا، ثم نحسب الطول بفيثاغورس. ' + (Math.abs(mag - (Math.abs(k) * A.m + Bv.m)) < 0.01 ? 'هنا الطول يساوي مجموع الطولين لأن المتجهين في الاتجاه نفسه.' : 'لاحظ أن طول المحصلة لا يساوي مجموع الطولين.')) + '</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
