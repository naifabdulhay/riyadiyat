const { ctl, out, fig } = K.layout(root);
let a = 1, b = 0, c = -3, d = 0, x0 = 1.5;
const P = new K.Plot(fig, { xmin: -4, xmax: 4, ymin: -8, ymax: 8 });
K.slider(ctl, { label: 'معامل \\(x^3\\): \\(a\\)', min: -2, max: 2, step: 0.5, value: a }, v => { a = v; upd(); });
K.slider(ctl, { label: 'معامل \\(x^2\\): \\(b\\)', min: -3, max: 3, step: 0.5, value: b }, v => { b = v; upd(); });
K.slider(ctl, { label: 'معامل \\(x\\): \\(c\\)', min: -4, max: 4, step: 0.5, value: c }, v => { c = v; upd(); });
K.slider(ctl, { label: 'الحد الثابت \\(d\\)', min: -4, max: 4, step: 0.5, value: d }, v => { d = v; upd(); });
const sx = K.slider(ctl, { label: 'النقطة \\(x_0\\) (أو اسحبها على الرسم)', min: -3.5, max: 3.5, step: 0.1, value: x0 }, v => { x0 = v; upd(); });
const f = x => a * x ** 3 + b * x * x + c * x + d, fp = x => 3 * a * x * x + 2 * b * x + c;
P.drags.push({ x: () => x0, y: () => f(x0), move: (x) => { x0 = Math.max(-3.5, Math.min(3.5, Math.round(x * 10) / 10)); sx.v = x0; upd(); } });
P.draw = p => {
  p.fn(fp, 'c4', { w: 2.4, dash: [7, 5] });
  p.fn(f, 'c1', { w: 3 });
  const m = fp(x0), y0 = f(x0);
  p.line(x0, y0, x0 + 1, y0 + m, 'c2', { w: 2 });
  p.seg(x0, 0, x0, m, 'c4', { w: 4 });
  p.seg(x0, y0, x0, m, 'mute', { w: 1, dash: [3, 4] });
  p.pt(x0, m, 'c4', { r: 5 });
  p.pt(x0, y0, 'c2', { r: 7, ring: true });
};
const term = (k, s) => k === 0 ? '' : (k > 0 ? ' + ' : ' - ') + (Math.abs(k) === 1 && s ? '' : K.fmt(Math.abs(k), 3)) + s;
const poly = (cs, vs) => { let s = cs.map((k, i) => term(k, vs[i])).join(''); s = s.replace(/^ \+ /, '').replace(/^ - /, '-'); return s || '0'; };
function upd() {
  K.legend(P, [['c1', 'f(x)'], ['c4', "f'(x)"], ['c2', 'المماس']]);
  const m = fp(x0);
  let h = '<div>\\(f(x) = ' + poly([a, b, c, d], ['x^3', 'x^2', 'x', '']) + '\\)</div>';
  h += '<div>\\(f\'(x) = ' + poly([3 * a, 2 * b, c], ['x^2', 'x', '']) + '\\)</div>';
  h += '<div>عند \\(x_0 = ' + K.fmt(x0, 2) + '\\): ميل المماس</div><div class="big">\\(f\'(' + K.fmt(x0, 2) + ') = ' + K.fmt(m, 3) + '\\)</div>';
  let v = Math.abs(m) < 0.05 ? 'المشتقة صفر تقريبًا: المماس أفقي، والنقطة قد تكون قمة أو قاعًا (أو نقطة انعطاف أفقية).' : m > 0 ? 'المشتقة موجبة: الدالة <b>متزايدة</b> هنا، ومنحنى \\(f\'\\) فوق محور \\(x\\).' : 'المشتقة سالبة: الدالة <b>متناقصة</b> هنا، ومنحنى \\(f\'\\) تحت محور \\(x\\).';
  h += '<div class="verdict">' + v + ' العمود البنفسجي طوله يساوي ميل المماس.</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
