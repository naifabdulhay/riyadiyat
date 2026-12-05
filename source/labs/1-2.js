const { ctl, out, fig } = K.layout(root);
let a = 0.25, b = 0, c = -2, d = 0, showY = false, showO = false;
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -8, ymax: 8 });
const f = x => a * x * x * x + b * x * x + c * x + d;
const opt = { min: -2, max: 2, step: 0.25 };
K.slider(ctl, Object.assign({ label: 'المعامل \\(a\\) (معامل \\(x^3\\))', value: a }, opt), v => { a = v; upd(); });
K.slider(ctl, Object.assign({ label: 'المعامل \\(b\\) (معامل \\(x^2\\))', value: b }, opt), v => { b = v; upd(); });
K.slider(ctl, { label: 'المعامل \\(c\\) (معامل \\(x\\))', min: -6, max: 6, step: 0.5, value: c }, v => { c = v; upd(); });
K.slider(ctl, { label: 'الحد الثابت \\(d\\)', min: -5, max: 5, step: 0.5, value: d }, v => { d = v; upd(); });
K.check(ctl, 'اعكس حول المحور \\(y\\): ارسم \\(f(-x)\\)', false, v => { showY = v; upd(); });
K.check(ctl, 'دوّر حول نقطة الأصل: ارسم \\(-f(-x)\\)', false, v => { showO = v; upd(); });
function zeros() {
  const z = []; const N = 2400, A = -6, B = 6; let px = A, pv = f(A);
  for (let i = 1; i <= N; i++) {
    const x = A + (B - A) * i / N, v = f(x);
    if (Math.abs(v) < 1e-12) { if (!z.some(q => Math.abs(q - x) < 1e-3)) z.push(x); }
    else if (pv * v < 0) { let lo = px, hi = x; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; if (f(lo) * f(m) <= 0) hi = m; else lo = m; } const r = (lo + hi) / 2; if (!z.some(q => Math.abs(q - r) < 1e-3)) z.push(r); }
    px = x; pv = v;
  }
  return z.sort((p, q) => p - q);
}
function poly(A, B, C, D) {
  const t = []; const add = (co, pw) => { if (Math.abs(co) < 1e-12) return; const s = co < 0 ? '-' : '+'; const m = Math.abs(co); const cs = (m === 1 && pw > 0) ? '' : K.fmt(m, 2); t.push([s, cs + (pw === 3 ? 'x^3' : pw === 2 ? 'x^2' : pw === 1 ? 'x' : '')]); };
  add(A, 3); add(B, 2); add(C, 1); add(D, 0);
  if (!t.length) return '0';
  return t.map((p, i) => (i === 0 ? (p[0] === '-' ? '-' : '') : ' ' + p[0] + ' ') + p[1]).join('');
}
P.draw = p => {
  if (showY) p.fn(x => f(-x), 'c3', { dash: [8, 6], w: 2.4 });
  if (showO) p.fn(x => -f(-x), 'c4', { dash: [3, 5], w: 2.6 });
  p.fn(f, 'c1', { w: 3 });
  zeros().forEach(z => p.pt(z, 0, 'c2', { r: 6 }));
  p.pt(0, d, 'c5', { r: 6, label: '(0, ' + K.fmt(d, 2) + ')', lc: 'c5' });
};
function upd() {
  const z = zeros();
  const even = Math.abs(a) < 1e-12 && Math.abs(c) < 1e-12, odd = Math.abs(b) < 1e-12 && Math.abs(d) < 1e-12;
  const items = [['c1', 'f(x)']]; if (showY) items.push(['c3', 'f(-x)']); if (showO) items.push(['c4', '-f(-x)']);
  K.legend(P, items);
  let h = '<h4>الدالة</h4><div>\\(f(x) = ' + poly(a, b, c, d) + '\\)</div><div>\\(f(-x) = ' + poly(-a, b, -c, d) + '\\)</div><div>\\(-f(x) = ' + poly(-a, -b, -c, -d) + '\\)</div>';
  h += '<h4 style="margin-top:8px">القراءة من التمثيل</h4><div>المقطع \\(y\\): \\(f(0) = ' + K.fmt(d, 2) + '\\)</div>';
  h += '<div>الأصفار الحقيقية (' + z.length + '): ' + (z.length ? z.map(v => '\\(' + K.fmt(v, 2) + '\\)').join('، ') : 'لا يقطع المنحنى المحور \\(x\\) في هذه النافذة') + '</div>';
  let v;
  if (even && odd) v = 'الدالة الصفرية زوجية وفردية في الوقت نفسه.';
  else if (even) v = '✓ \\(f(-x) = f(x)\\): الدالة <b>زوجية</b>، ومنحناها متماثل حول المحور \\(y\\). (كل القوى زوجية)';
  else if (odd) v = '✓ \\(f(-x) = -f(x)\\): الدالة <b>فردية</b>، ومنحناها متماثل حول نقطة الأصل. (كل القوى فردية ولا حد ثابت)';
  else v = 'الدالة <b>ليست زوجية ولا فردية</b>؛ فيها قوى زوجية وقوى فردية معًا.';
  out.innerHTML = h + '<div class="verdict">' + v + '</div>'; K.math(out); P.render();
}
upd();
