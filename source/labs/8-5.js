const { ctl, out, fig } = K.layout(root);
const FX = {
  par: { tex: 'f(x) = -x^2 + 12x', f: x => -x * x + 12 * x, a: 0, b: 12, I: 288, view: [-1, 13, -4, 40] },
  sq: { tex: 'f(x) = x^2', f: x => x * x, a: 0, b: 2, I: 8 / 3, view: [-0.3, 2.3, -0.4, 4.5] },
  lin: { tex: 'f(x) = 2x + 1', f: x => 2 * x + 1, a: 1, b: 3, I: 10, view: [-0.3, 3.5, -0.8, 8] },
  cost: { tex: 'f(x) = 10 - 0.002x', f: x => 10 - 0.002 * x, a: 0, b: 1000, I: 9000, view: [-60, 1100, -1, 12] }
};
let key = 'par', n = 4, kind = 'R';
const P = new K.Plot(fig, { xmin: -1, xmax: 13, ymin: -4, ymax: 40 });
K.seg(ctl, { label: 'الدالة والفترة', value: key, options: [['par', '\\(-x^2 + 12x\\)'], ['sq', '\\(x^2\\)'], ['lin', '\\(2x + 1\\)'], ['cost', 'التكلفة الحدية']] }, v => { key = v; upd(); });
K.slider(ctl, { label: 'عدد المستطيلات \\(n\\)', min: 1, max: 100, step: 1, value: n }, v => { n = v; upd(); });
K.seg(ctl, { label: 'ارتفاع المستطيل عند', value: kind, options: [['R', 'الطرف الأيمن'], ['L', 'الطرف الأيسر'], ['M', 'المنتصف']] }, v => { kind = v; upd(); });
const sample = (F, i, dx) => kind === 'R' ? F.a + (i + 1) * dx : kind === 'L' ? F.a + i * dx : F.a + (i + 0.5) * dx;
P.draw = p => {
  const F = FX[key], dx = (F.b - F.a) / n;
  for (let i = 0; i < n; i++) {
    const x0 = F.a + i * dx, h = F.f(sample(F, i, dx));
    p.poly([[x0, 0], [x0 + dx, 0], [x0 + dx, h], [x0, h]], 'c2', { close: true, fill: 'c2', alpha: 0.28, w: n > 40 ? 0.6 : 1.3 });
    if (n <= 12) p.pt(sample(F, i, dx), h, 'c2', { r: 3.5 });
  }
  p.fn(F.f, 'c1', { w: 3 });
};
function upd() {
  const F = FX[key], dx = (F.b - F.a) / n;
  P.set({ xmin: F.view[0], xmax: F.view[1], ymin: F.view[2], ymax: F.view[3], xstep: key === 'cost' ? 200 : null });
  let S = 0; for (let i = 0; i < n; i++) S += F.f(sample(F, i, dx)) * dx;
  K.legend(P, [['c1', 'f(x)'], ['c2', 'المستطيلات']]);
  const nm = { R: 'الطرف الأيمن', L: 'الطرف الأيسر', M: 'المنتصف' }[kind];
  let h = '<h4>\\(' + F.tex + '\\) على \\([' + F.a + ', ' + F.b + ']\\)</h4>';
  h += '<div>\\(\\Delta x = \\dfrac{' + F.b + ' - ' + F.a + '}{' + n + '} = ' + K.fmt(dx, 4) + '\\)</div>';
  h += '<div>مجموع المستطيلات (' + nm + '): \\(\\sum f(x_i)\\,\\Delta x \\approx ' + K.fmt(S, 4) + '\\)</div>';
  h += '<div>المساحة الدقيقة: \\(\\int_{' + F.a + '}^{' + F.b + '} f(x)\\,dx = ' + K.fmt(F.I, 4) + '\\)</div>';
  const err = S - F.I, pc = Math.abs(err) / F.I * 100;
  h += '<div>الخطأ</div><div class="big">\\(' + (err >= 0 ? '+' : '') + K.fmt(err, 4) + '\\)</div><div>(نحو \\(' + K.fmt(pc, 2) + '\\%\\) من المساحة)</div>';
  let v;
  if (Math.abs(err) < 1e-9) v = 'التقريب مطابق تمامًا! في الدالة الخطية تعوّض قاعدة المنتصف الزيادة بالنقصان.';
  else v = (err > 0 ? 'التقريب أكبر من المساحة الحقيقية.' : 'التقريب أصغر من المساحة الحقيقية.') + (n < 30 ? ' زد \\(n\\) لتقترب أكثر.' : ' مع \\(n\\) كبيرة يقترب المجموع من التكامل: هذا هو تعريف التكامل المحدد.');
  h += '<div class="verdict">' + v + '</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
