const { ctl, out, fig } = K.layout(root);
const FX = {
  sq: { tex: 'f(x) = x^2', f: x => x * x, d: x => 2 * x, dtex: "2x", view: [-3, 4, -2, 10], a: [-2, 3, 1] },
  cub: { tex: 'f(x) = x^3 - 3x', f: x => x ** 3 - 3 * x, d: x => 3 * x * x - 3, dtex: "3x^2 - 3", view: [-3, 3, -5, 5], a: [-2, 2, 0.5] },
  rt: { tex: 'f(x) = \\sqrt{x}', f: x => x < 0 ? NaN : Math.sqrt(x), d: x => 0.5 / Math.sqrt(x), dtex: "\\frac{1}{2\\sqrt{x}}", view: [-0.5, 6, -0.5, 3], a: [0.25, 4, 1] },
  ball: { tex: 'h(t) = 64t - 16t^2', f: x => 64 * x - 16 * x * x, d: x => 64 - 32 * x, dtex: "64 - 32t", view: [-0.3, 4.3, -10, 75], a: [0, 3.5, 1], ball: true }
};
const HS = [2, 1, 0.5, 0.1, 0.01, 0.001];
let key = 'sq', a = 1, hi = 1;
const P = new K.Plot(fig, { xmin: -3, xmax: 4, ymin: -2, ymax: 10 });
K.seg(ctl, { label: 'الدالة', value: key, options: [['sq', '\\(x^2\\)'], ['cub', '\\(x^3 - 3x\\)'], ['rt', '\\(\\sqrt{x}\\)'], ['ball', 'كرة مقذوفة']] }, v => { key = v; const A = FX[v].a; sa.inp.min = A[0]; sa.inp.max = A[1]; a = A[2]; sa.v = a; upd(); });
const sa = K.slider(ctl, { label: 'نقطة التماس \\(a\\)', min: -2, max: 3, step: 0.25, value: a }, v => { a = v; upd(); });
K.slider(ctl, { label: 'المسافة \\(h\\)', min: 0, max: 5, step: 1, value: hi, fmt: i => 'h = ' + HS[i] }, v => { hi = v; upd(); });
const ck = K.check(ctl, 'أظهر المماس', true, () => upd());
P.draw = p => {
  const F = FX[key], h = HS[hi], fa = F.f(a), fb = F.f(a + h), ms = (fb - fa) / h, mt = F.d(a);
  p.fn(F.f, 'c1', { w: 3, from: F.ball ? 0 : undefined, to: F.ball ? 4 : undefined });
  if (ck.v && Number.isFinite(mt)) p.line(a, fa, a + 1, fa + mt, 'c2', { w: 2.2, dash: [7, 5] });
  if (Number.isFinite(ms)) p.line(a, fa, a + h, fb, 'c3', { w: 2.2 });
  p.pt(a, fa, 'c2', { r: 6.5, ring: true }); p.pt(a + h, fb, 'c3', { r: 5.5 });
};
function upd() {
  const F = FX[key], h = HS[hi], fa = F.f(a), fb = F.f(a + h), ms = (fb - fa) / h, mt = F.d(a);
  P.set({ xmin: F.view[0], xmax: F.view[1], ymin: F.view[2], ymax: F.view[3], xlab: F.ball ? 't' : 'x', ylab: F.ball ? 'h' : 'y' });
  K.legend(P, [['c1', F.ball ? 'h(t)' : 'f(x)'], ['c3', 'القاطع'], ['c2', 'المماس']]);
  const v = F.ball ? 't' : 'x';
  let s = '<h4>\\(' + F.tex + '\\)</h4>';
  s += '<div>' + (F.ball ? 'السرعة المتوسطة المتجهة' : 'ميل القاطع') + ': \\(\\dfrac{f(' + K.fmt(a, 3) + ' + ' + h + ') - f(' + K.fmt(a, 3) + ')}{' + h + '} = ' + K.fmt(ms, 5) + '\\)</div>';
  s += '<div>' + (F.ball ? 'السرعة المتجهة اللحظية' : 'ميل المماس') + ': \\(' + (F.ball ? 'v(t)' : 'm') + ' = ' + F.dtex + '\\)، وعند \\(' + v + ' = ' + K.fmt(a, 3) + '\\): \\(' + K.fmt(mt, 4) + '\\)</div>';
  s += '<div>الفرق بين الميلين:</div><div class="big">\\(' + K.fmt(Math.abs(ms - mt), 5) + '\\)</div>';
  const near = Math.abs(ms - mt) < 0.05;
  let vd = near ? 'القاطع التصق تقريبًا بالمماس: ميله يكاد يساوي ميل المماس، وهذا معنى النهاية عندما \\(h \\to 0\\).' : 'صغّر \\(h\\) لتقرّب النقطة الثانية من نقطة التماس.';
  if (F.ball) vd += ' ' + (Math.abs(mt) < 1e-9 ? 'السرعة صفر: الكرة في أعلى نقطة.' : mt > 0 ? 'السرعة موجبة: الكرة تصعد.' : 'السرعة سالبة: الكرة تهبط.');
  else if (Math.abs(mt) < 1e-9) vd += ' المماس أفقي هنا (الميل صفر).';
  s += '<div class="verdict">' + vd + '</div>';
  out.innerHTML = s; K.math(out); P.render();
}
upd();
