const { ctl, out, fig } = K.layout(root);
let base = [12, 15, 15, 16, 18, 19, 21], outlier = false, n = 400;
const P = new K.Plot(fig, { xmin: 0, xmax: 70, ymin: -1, ymax: 8, bare: false, ylab: '' });
const w = K.el('div', 'ctl'); w.innerHTML = '<label for="dat"><span>البيانات (افصل بفواصل)</span></label><input id="dat" style="width:100%;min-height:44px;font:16px \'Plex Arabic\',sans-serif;padding:6px 10px;border:1.5px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink);direction:ltr">';
ctl.appendChild(w); const inp = w.querySelector('input'); inp.value = base.join(', ');
inp.addEventListener('input', () => { const v = inp.value.split(/[,،\s]+/).map(s => K.evalExpr(s)).filter(x => x != null && Number.isFinite(x)); if (v.length) { base = v; upd(); } });
K.check(ctl, 'أضف قيمة متطرفة (60)', false, v => { outlier = v; upd(); });
K.slider(ctl, { label: 'حاسبة هامش الخطأ: حجم العينة \\(n\\)', min: 25, max: 5000, step: 25, value: n }, v => { n = v; upd(); });
const data = () => outlier ? base.concat([60]) : base.slice();
function stats(d) {
  const s = d.slice().sort((a, b) => a - b), N = s.length, mean = s.reduce((a, b) => a + b, 0) / N;
  const med = N % 2 ? s[(N - 1) / 2] : (s[N / 2 - 1] + s[N / 2]) / 2;
  const cnt = {}; s.forEach(x => { cnt[x] = (cnt[x] || 0) + 1; }); const mx = Math.max(...Object.values(cnt)); const modes = mx > 1 ? Object.keys(cnt).filter(k => cnt[k] === mx).map(Number) : [];
  const v = s.reduce((a, x) => a + (x - mean) ** 2, 0) / N; return { s, N, mean, med, modes, v, sd: Math.sqrt(v), mn: s[0], mxv: s[N - 1] };
}
P.draw = p => {
  const st = stats(data());
  p.band(st.mean - st.sd, st.mean + st.sd, 'c5', 0.12);
  const stack = {}; st.s.forEach(x => { stack[x] = (stack[x] || 0) + 1; p.pt(x, stack[x] - 0.5, 'c1', { r: 6 }); });
  p.vline(st.mean, 'c2', { w: 2.4 }); p.vline(st.med, 'c3', { w: 2.4, dash: [6, 5] });
  st.modes.forEach(m => p.pt(m, -0.5, 'c4', { r: 5 }));
};
function upd() {
  const st = stats(data()), f = x => K.fmt(x, 2);
  const lo = Math.min(0, st.mn - 3), hi = Math.max(st.mxv + 5, 25); P.set({ xmin: lo, xmax: hi, ymin: -1.5, ymax: Math.max(6, Math.max(...Object.values(st.s.reduce((o, x) => (o[x] = (o[x] || 0) + 1, o), {}))) + 2) });
  K.legend(P, [['c2', '\\text{mean } \\mu'], ['c3', '\\text{median}'], ['c4', '\\text{mode}'], ['c5', '\\mu \\pm \\sigma']]);
  let h = '<div class="tbl-out"><table class="t"><tbody><tr><td>المتوسط</td><td>\\(' + f(st.mean) + '\\)</td><td>الوسيط</td><td>\\(' + f(st.med) + '\\)</td></tr>' +
    '<tr><td>المنوال</td><td>' + (st.modes.length ? '\\(' + st.modes.join(',\\ ') + '\\)' : 'لا يوجد') + '</td><td>المدى</td><td>\\(' + f(st.mxv - st.mn) + '\\)</td></tr>' +
    '<tr><td>التباين \\(\\sigma^2\\)</td><td>\\(' + f(st.v) + '\\)</td><td>الانحراف المعياري \\(\\sigma\\)</td><td>\\(' + f(st.sd) + '\\)</td></tr></tbody></table></div>';
  const gap = Math.abs(st.mean - st.med);
  h += '<div class="verdict">' + (gap > 2 ? 'المتوسط والوسيط متباعدان بنحو ' + f(gap) + '؛ توجد قيمة متطرفة تسحب المتوسط، فالوسيط أنسب لتمثيل البيانات.' : 'المتوسط والوسيط متقاربان؛ المتوسط مناسب لتمثيل البيانات.') + ' الشريط الذهبي يمتد انحرافًا معياريًّا واحدًا على جانبي المتوسط.</div>';
  h += '<h4 style="margin-top:10px">هامش خطأ المعاينة</h4><div>\\(n = ' + n + '\\): \\(\\pm\\dfrac{1}{\\sqrt{' + n + '}} \\approx \\pm ' + K.fmt(100 / Math.sqrt(n), 1) + '\\%\\)</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
