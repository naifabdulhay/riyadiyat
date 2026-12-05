const { ctl, out, fig } = K.layout(root);
const FN = {
  lin: { t: '2x - 3', f: x => 2 * x - 3 },
  sq: { t: 'x^2', f: x => x * x },
  rt: { t: '√x', tx: '\\sqrt{x}', f: x => x >= 0 ? Math.sqrt(x) : NaN },
  rc: { t: '1/x', tx: '\\tfrac{1}{x}', f: x => x === 0 ? NaN : 1 / x },
  m4: { t: 'x - 4', f: x => x - 4 },
  p3: { t: 'x + 3', f: x => x + 3 },
  ab: { t: '|x|', f: x => Math.abs(x) },
  d8: { t: '0.8x', f: x => 0.8 * x },
  c50: { t: 'x - 50', f: x => x - 50 }
};
const opts = Object.keys(FN).map(k => [k, FN[k].t]);
let fk = 'sq', gk = 'p3', X = 2;
const P = new K.Plot(fig, { xmin: -8, xmax: 8, ymin: -8, ymax: 8 });
K.select(ctl, { label: 'الدالة \\(f(x)\\)', options: opts, value: fk }, v => { fk = v; upd(); });
K.select(ctl, { label: 'الدالة \\(g(x)\\)', options: opts, value: gk }, v => { gk = v; upd(); });
K.numIn(ctl, 'المُدخل \\(x =\\)', X, v => { X = v; upd(); });
const f = x => FN[fk].f(x), g = x => FN[gk].f(x);
const tx = k => FN[k].tx || FN[k].t;
const sh = v => Number.isFinite(v) ? K.fmt(v, 3) : '\\text{غير معرّفة}';
function pipe(first, second, n1, n2) {
  const a = first(X), b = Number.isFinite(a) ? second(a) : NaN;
  return '<div class="pipe"><span class="bx">\\(' + sh(X) + '\\)</span><span class="ar">→</span><span class="bx mc">\\(' + n1 + '\\)</span><span class="ar">→</span><span class="bx">\\(' + sh(a) + '\\)</span><span class="ar">→</span><span class="bx mc">\\(' + n2 + '\\)</span><span class="ar">→</span><span class="bx" style="border-color:var(--coral)">\\(' + sh(b) + '\\)</span></div>';
}
P.draw = p => {
  p.fn(f, 'mute', { dash: [6, 6], w: 1.8 }); p.fn(g, 'c5', { dash: [3, 5], w: 1.8 });
  p.fn(x => f(g(x)), 'c2', { w: 3 }); p.fn(x => g(f(x)), 'c3', { w: 3 });
  const a = f(g(X)), b = g(f(X)); if (Number.isFinite(a)) p.pt(X, a, 'c2', { r: 6.5, ring: true }); if (Number.isFinite(b)) p.pt(X, b, 'c3', { r: 6.5, ring: true });
};
function upd() {
  const xr = Math.max(8, Math.abs(X) * 1.3);
  let lo = Infinity, hi = -Infinity; for (let i = 0; i <= 200; i++) { const x = -xr + 2 * xr * i / 200; [f(g(x)), g(f(x))].forEach(v => { if (Number.isFinite(v) && Math.abs(v) < xr * 4) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }); }
  if (!Number.isFinite(lo)) { lo = -xr; hi = xr; } const pad = Math.max(1, (hi - lo) * 0.12); lo = Math.min(lo - pad, -1); hi = Math.max(hi + pad, 1);
  P.set({ xmin: -xr, xmax: xr, ymin: lo, ymax: hi });
  K.legend(P, [['mute', 'f'], ['c5', 'g'], ['c2', 'f \\circ g'], ['c3', 'g \\circ f']]);
  const fx = f(X), gx = g(X);
  let h = '<h4>\\([f \\circ g](x) = f(g(x))\\): نطبّق \\(g\\) أولًا</h4><div class="pipes">' + pipe(g, f, 'g', 'f') + '</div>';
  h += '<h4>\\([g \\circ f](x) = g(f(x))\\): نطبّق \\(f\\) أولًا</h4><div class="pipes">' + pipe(f, g, 'f', 'g') + '</div>';
  const a = f(g(X)), b = g(f(X));
  h += '<div class="verdict">' + (Number.isFinite(a) && Number.isFinite(b) ? (Math.abs(a - b) < 1e-9 ? 'الناتجان متساويان عند هذا المُدخل.' : 'الترتيب غيّر الناتج: الفرق \\(' + K.fmt(Math.abs(a - b), 3) + '\\).') : 'أحد الترتيبين غير معرّف عند هذا المُدخل؛ لأن ناتج الدالة الداخلية ليس في مجال الدالة الخارجية.') + '</div>';
  h += '<h4 style="margin-top:10px">العمليات عند \\(x = ' + sh(X) + '\\)</h4><div class="tbl-out"><table class="t"><tbody>' +
    '<tr><td>\\((f + g)(x)\\)</td><td>\\(' + sh(fx + gx) + '\\)</td><td>\\((f - g)(x)\\)</td><td>\\(' + sh(fx - gx) + '\\)</td></tr>' +
    '<tr><td>\\((f \\cdot g)(x)\\)</td><td>\\(' + sh(fx * gx) + '\\)</td><td>\\(\\left(\\frac{f}{g}\\right)(x)\\)</td><td>\\(' + (gx === 0 ? '\\text{غير معرّفة}' : sh(fx / gx)) + '\\)</td></tr></tbody></table></div>';
  h += '<div style="font-size:14px;color:var(--mute)">\\(f(x) = ' + tx(fk) + '\\)، \\(g(x) = ' + tx(gk) + '\\)</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
