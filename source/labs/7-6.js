const { ctl, out, fig } = K.layout(root);
let n = 5, p = 0.7, k = 4, kind = 'eq';
const P = new K.Plot(fig, { xmin: -1, xmax: 6, ymin: -0.02, ymax: 0.5, xstep: 1, ylab: 'P' });
K.slider(ctl, { label: 'عدد المحاولات \\(n\\)', min: 1, max: 40, step: 1, value: n }, v => { n = v; if (k > n) { k = n; sk.v = k; } sk.inp.max = n; upd(); });
K.slider(ctl, { label: 'احتمال النجاح \\(p\\)', min: 0.05, max: 0.95, step: 0.05, value: p }, v => { p = v; upd(); });
const sk = K.slider(ctl, { label: 'عدد النجاحات \\(k\\)', min: 0, max: 5, step: 1, value: k }, v => { k = Math.min(v, n); upd(); });
K.seg(ctl, { label: 'الاحتمال', value: kind, options: [['eq', '\\(P(X = k)\\)'], ['le', '\\(P(X \\le k)\\)'], ['ge', '\\(P(X \\ge k)\\)']] }, v => { kind = v; upd(); });
const C = (a, b) => { let r = 1; for (let i = 1; i <= b; i++) r = r * (a - b + i) / i; return r; };
const pm = i => C(n, i) * Math.pow(p, i) * Math.pow(1 - p, n - i);
const sel = i => kind === 'eq' ? i === k : kind === 'le' ? i <= k : i >= k;
P.draw = pl => {
  for (let i = 0; i <= n; i++) { const v = pm(i); pl.poly([[i - 0.4, 0], [i + 0.4, 0], [i + 0.4, v], [i - 0.4, v]], sel(i) ? 'c2' : 'c1', { close: true, fill: sel(i) ? 'c2' : 'c1', alpha: sel(i) ? 0.6 : 0.25, w: 1.2 }); }
  const mu = n * p, sd = Math.sqrt(n * p * (1 - p)); pl.vline(mu, 'c4', { w: 2, dash: [5, 4] }); pl.seg(mu - sd, pl.v.ymax * 0.92, mu + sd, pl.v.ymax * 0.92, 'c5', { w: 3 });
};
function upd() {
  let mx = 0; for (let i = 0; i <= n; i++) mx = Math.max(mx, pm(i));
  P.set({ xmin: -1, xmax: n + 1, ymin: -mx * 0.06, ymax: mx * 1.25, xstep: n > 20 ? 5 : n > 10 ? 2 : 1 });
  let s = 0; for (let i = 0; i <= n; i++) if (sel(i)) s += pm(i);
  const lbl = kind === 'eq' ? 'P(X = ' + k + ')' : kind === 'le' ? 'P(X \\le ' + k + ')' : 'P(X \\ge ' + k + ')';
  K.legend(P, [['c2', lbl], ['c4', '\\mu = np'], ['c5', '\\mu \\pm \\sigma']]);
  let h = '<h4>\\(n = ' + n + ',\\ p = ' + K.fmt(p, 2) + ',\\ q = ' + K.fmt(1 - p, 2) + '\\)</h4>';
  if (kind === 'eq') h += '<div>\\(' + lbl + ' = {}_{' + n + '}C_{' + k + '}(' + K.fmt(p, 2) + ')^{' + k + '}(' + K.fmt(1 - p, 2) + ')^{' + (n - k) + '} = ' + C(n, k) + ' \\times ' + K.fmt(Math.pow(p, k) * Math.pow(1 - p, n - k), 5) + '\\)</div>';
  else h += '<div>\\(' + lbl + '\\) = مجموع الأعمدة البرتقالية' + (kind === 'ge' && k === 1 ? '، أو بالمتممة \\(1 - q^{' + n + '}\\)' : '') + '</div>';
  h += '<div class="big">\\(\\approx ' + K.fmt(s, 4) + '\\)</div>';
  h += '<div>\\(\\mu = np = ' + K.fmt(n * p, 2) + '\\)، \\(\\sigma = \\sqrt{npq} \\approx ' + K.fmt(Math.sqrt(n * p * (1 - p)), 2) + '\\)</div>';
  h += '<div class="verdict">' + (Math.abs(p - 0.5) < 0.01 ? 'عندما p = 0.5 يكون المدرّج متماثلًا.' : p > 0.5 ? 'p أكبر من 0.5: الأعمدة الكبيرة جهة اليمين، والذيل لليسار (التواء سلبي).' : 'p أصغر من 0.5: الأعمدة الكبيرة جهة اليسار، والذيل لليمين (التواء إيجابي).') + (n >= 25 ? ' ومع n كبيرة يقترب الشكل من منحنى التوزيع الطبيعي.' : '') + '</div>';
  out.innerHTML = h; K.math(out); P.render();
}
upd();
