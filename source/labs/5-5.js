const { ctl, out, fig } = K.layout(root);
let u = [3, 0, 0], v = [1, 2, 0];
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -5, ymax: 7, equal: true, bare: true });
const V = K.v3({ phi: -40, elev: 22 });
['x', 'y', 'z'].forEach((n, i) => K.slider(ctl, { label: '\\(\\vec u\\): المركبة \\(' + n + '\\)', min: -3, max: 3, step: 1, value: u[i] }, x => { u[i] = x; upd(); }));
['x', 'y', 'z'].forEach((n, i) => K.slider(ctl, { label: '\\(\\vec v\\): المركبة \\(' + n + '\\)', min: -3, max: 3, step: 1, value: v[i] }, x => { v[i] = x; upd(); }));
K.slider(ctl, { label: 'زاوية الرؤية', min: -180, max: 180, step: 5, value: -40, fmt: x => x + '°' }, x => { V.o.phi = x; upd(); });
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], -(a[0] * b[2] - a[2] * b[0]), a[0] * b[1] - a[1] * b[0]];
const len = a => Math.hypot(...a), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
P.draw = p => {
  V.grid(p, 4); V.axes(p, 4.5);
  const s = [u[0] + v[0], u[1] + v[1], u[2] + v[2]];
  const poly = [[0, 0, 0], u, s, v].map(q => V.pr(...q)); p.poly(poly, 'c5', { close: true, fill: 'c5', alpha: 0.22, w: 1.6 });
  V.seg(p, [0, 0, 0], u, 'c1', { w: 3.2, arrow: true }); V.seg(p, [0, 0, 0], v, 'c3', { w: 3.2, arrow: true });
  let c = cross(u, v); const L = len(c); if (L > 5) c = c.map(x => x * 5 / L);
  if (L > 1e-9) V.seg(p, [0, 0, 0], c, 'c2', { w: 3.6, arrow: true });
  V.text(p, u.map(x => x * 1.1), 'u', 'c1', { bold: true, align: 'center' }); V.text(p, v.map(x => x * 1.1), 'v', 'c3', { bold: true, align: 'center' }); if (L > 1e-9) V.text(p, c.map(x => x * 1.1), 'u×v', 'c2', { bold: true, align: 'center' });
};
function upd() {
  const c = cross(u, v), L = len(c), d = dot(u, v), f = x => K.fmt(x, 2);
  K.legend(P, [['c1', '\\vec u'], ['c3', '\\vec v'], ['c2', '\\vec u \\times \\vec v' + (L > 5 ? '\\ (\\text{scaled})' : '')], ['c5', '\\text{area}']]);
  let h = '<h4>\\(\\vec u \\times \\vec v = \\langle ' + c.join(', ') + ' \\rangle\\)</h4>';
  h += '<div>تحقق التعامد: \\((\\vec u \\times \\vec v) \\cdot \\vec u = ' + dot(c, u) + '\\)، \\((\\vec u \\times \\vec v) \\cdot \\vec v = ' + dot(c, v) + '\\)</div>';
  h += '<div class="big" style="font-size:19px">المساحة \\(= |\\vec u \\times \\vec v| = \\sqrt{' + dot(c, c) + '} \\approx ' + f(L) + '\\)</div>';
  if (len(u) && len(v)) { const th = Math.acos(Math.max(-1, Math.min(1, d / (len(u) * len(v))))) * 180 / Math.PI; h += '<div>\\(\\vec u \\cdot \\vec v = ' + d + '\\)، والزاوية \\(\\theta \\approx ' + K.fmt(th, 1) + '^\\circ\\)، و \\(|\\vec u||\\vec v|\\sin\\theta \\approx ' + f(len(u) * len(v) * Math.sin(th * Math.PI / 180)) + '\\)</div>'; }
  h += '<div class="verdict">' + (L < 1e-9 ? 'الضرب الاتجاهي هو <b>المتجه الصفري</b>: المتجهان متوازيان (أو أحدهما صفري)، ومتوازي الأضلاع مسطّح مساحته صفر.' : 'المتجه البرتقالي عمودي على المستوى الذي يحوي \\(\\vec u\\) و \\(\\vec v\\)، وطوله يساوي مساحة متوازي الأضلاع المظلّل.') + '</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
