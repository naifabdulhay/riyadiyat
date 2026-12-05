const { ctl, out, fig } = K.layout(root);
const FX = {
  hole: { tex: 'f(x) = \\dfrac{x^2 - 1}{x - 1}', c: 1, f: x => Math.abs(x - 1) < 1e-12 ? NaN : (x * x - 1) / (x - 1), L: 2, R: 2, view: [-2, 4, -1, 5], hole: [1, 2] },
  jump: { tex: 'f(x) = \\begin{cases} x + 1, & x < 1 \\\\ 4 - x, & x \\ge 1 \\end{cases}', c: 1, f: x => x < 1 ? x + 1 : 4 - x, L: 2, R: 3, view: [-2, 4, -1, 5], jump: 0.5 },
  inf: { tex: 'f(x) = \\dfrac{1}{x^2}', c: 0, f: x => 1 / (x * x), L: Infinity, R: Infinity, view: [-3, 3, -1, 8] },
  osc: { tex: 'f(x) = \\sin\\dfrac{1}{x}', c: 0, f: x => Math.sin(1 / x), L: NaN, R: NaN, view: [-0.6, 0.6, -1.5, 1.5] },
  ratinf: { tex: 'f(x) = \\dfrac{2x + 1}{x}', c: Infinity, f: x => (2 * x + 1) / x, L: 2, view: [-10, 40, -2, 6] }
};
const HS = [1, 0.1, 0.01, 0.001, 0.0001];
let key = 'hole', hi = 1, big = 10;
const P = new K.Plot(fig, { xmin: -2, xmax: 4, ymin: -1, ymax: 5 });
K.seg(ctl, { label: 'اختر الدالة', value: key, options: [['hole', 'فجوة'], ['jump', 'قفزة'], ['inf', 'غير محدودة'], ['osc', 'متذبذبة'], ['ratinf', 'عند المالانهاية']] }, v => { key = v; sh.el.hidden = v === 'ratinf'; sb.el.hidden = v !== 'ratinf'; upd(); });
const sh = K.slider(ctl, { label: 'المسافة \\(h\\) عن \\(c\\)', min: 0, max: 4, step: 1, value: hi, fmt: i => 'h = ' + HS[i] }, v => { hi = v; upd(); });
const sb = K.slider(ctl, { label: 'قيمة \\(x\\) الكبيرة', min: 1, max: 6, step: 1, value: 1, fmt: i => 'x = 10^' + i }, v => { big = Math.pow(10, v); upd(); }); sb.el.hidden = true;
const show = v => Number.isNaN(v) ? '\\text{—}' : v === Infinity ? '\\infty' : v === -Infinity ? '-\\infty' : K.fmt(v, 5);
P.draw = p => {
  const F = FX[key];
  if (key === 'ratinf') { p.hline(2, 'c4', { dash: [6, 5], w: 1.6 }); p.fn(F.f, 'c1', { w: 3 }); const y = F.f(Math.min(big, 38)); p.pt(Math.min(big, 38), y, 'c2', { r: 6.5, ring: true }); return; }
  p.vline(F.c, 'mute', { dash: [4, 5], w: 1.2 }); p.fn(F.f, 'c1', { w: key === 'osc' ? 1.6 : 3, jump: F.jump });
  if (F.hole) p.pt(F.hole[0], F.hole[1], 'c1', { r: 6, hollow: true });
  if (key === 'jump') { p.pt(1, 2, 'c1', { r: 6, hollow: true }); p.pt(1, 3, 'c1', { r: 6 }); }
  const h = HS[hi] * (key === 'osc' ? 0.3 : 1); const yl = F.f(F.c - h), yr = F.f(F.c + h);
  p.pt(F.c - h, Math.min(yl, 1e3), 'c2', { r: 6.5, ring: true }); p.pt(F.c + h, Math.min(yr, 1e3), 'c3', { r: 6.5, ring: true });
};
function upd() {
  const F = FX[key]; P.set({ xmin: F.view[0], xmax: F.view[1], ymin: F.view[2], ymax: F.view[3] });
  let h = '<div>\\(' + F.tex + '\\)</div>';
  if (key === 'ratinf') {
    K.legend(P, [['c1', 'f(x)'], ['c4', 'y = 2']]);
    h += '<div class="tbl-out"><table class="t"><thead><tr><th>\\(x\\)</th><th>\\(f(x)\\)</th></tr></thead><tbody>' + [10, 100, 1000, 10000, 1e5, 1e6].filter(x => x <= big).map(x => '<tr><td>\\(' + x + '\\)</td><td>\\(' + K.fmt(F.f(x), 6) + '\\)</td></tr>').join('') + '</tbody></table></div>';
    h += '<div class="verdict">كلما كبرت \\(x\\) اقتربت القيم من \\(2\\): \\(\\lim\\limits_{x \\to \\infty} f(x) = 2\\)، والمستقيم \\(y = 2\\) خط تقارب أفقي.</div>';
  } else {
    K.legend(P, [['c1', 'f(x)'], ['c2', 'x \\to c^-'], ['c3', 'x \\to c^+']]);
    const k = key === 'osc' ? 0.3 : 1;
    h += '<div class="tbl-out"><table class="t"><thead><tr><th>\\(h\\)</th><th>\\(f(c - h)\\)</th><th>\\(f(c + h)\\)</th></tr></thead><tbody>' + HS.slice(0, hi + 1).map(s => '<tr><td>' + K.fmt(s * k, 5) + '</td><td>\\(' + show(F.f(F.c - s * k)) + '\\)</td><td>\\(' + show(F.f(F.c + s * k)) + '\\)</td></tr>').join('') + '</tbody></table></div>';
    const v = { hole: 'القيم تقترب من 2 من الجهتين: \\(\\lim\\limits_{x \\to 1} f(x) = 2\\)، مع أن الدالة غير معرّفة عند 1.', jump: 'من اليسار تقترب من 2، ومن اليمين من 3: النهاية من جهتين <b>غير موجودة</b> (قفزة).', inf: 'القيم تكبر بلا حدود: \\(\\lim\\limits_{x \\to 0} f(x) = \\infty\\)، أي أن النهاية <b>غير موجودة</b> كعدد (سلوك غير محدود).', osc: 'القيم تتذبذب بين \\(-1\\) و \\(1\\) ولا تستقر مهما صغرت \\(h\\): النهاية <b>غير موجودة</b> (سلوك متذبذب).' }[key];
    h += '<div class="verdict">' + (hi >= 2 ? v : 'صغّر \\(h\\) أكثر قبل أن تحكم.') + '</div>';
  }
  out.innerHTML = h; K.math(out); P.render();
}
upd();
