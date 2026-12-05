const { ctl, out, fig } = K.layout(root);
const FX = {
  cont: { tex: 'f(x) = x^2 - 2x + 2', f: x => x * x - 2 * x + 2, L: 1, R: 1, fc: 1 },
  hole: { tex: 'f(x) = \\dfrac{x^2 - 1}{x - 1}', f: x => Math.abs(x - 1) < 1e-12 ? NaN : (x * x - 1) / (x - 1), L: 2, R: 2, fc: null },
  moved: { tex: 'f(x) = \\begin{cases} x + 1, & x \\ne 1 \\\\ 4, & x = 1 \\end{cases}', f: x => x + 1, L: 2, R: 2, fc: 4 },
  jump: { tex: 'f(x) = \\begin{cases} x + 1, & x < 1 \\\\ x - 2, & x \\ge 1 \\end{cases}', f: x => x < 1 ? x + 1 : x - 2, L: 2, R: -1, fc: -1, jump: 0.5 },
  inf: { tex: 'f(x) = \\dfrac{1}{(x - 1)^2}', f: x => 1 / ((x - 1) * (x - 1)), L: Infinity, R: Infinity, fc: null }
};
const HS = [1, 0.5, 0.1, 0.05, 0.01, 0.001];
let mode = 'c', key = 'hole', hi = 1, deg = 3, sgnA = 1, zoom = 6;
const P = new K.Plot(fig, { xmin: -3, xmax: 5, ymin: -3, ymax: 6 });
K.seg(ctl, { label: 'الوضع', value: mode, options: [['c', 'الاتصال عند نقطة'], ['e', 'سلوك طرفي التمثيل']] }, v => { mode = v; boxC.hidden = v !== 'c'; boxE.hidden = v !== 'e'; upd(); });
const boxC = K.el('div', 'grp'); ctl.appendChild(boxC);
const boxE = K.el('div', 'grp'); boxE.hidden = true; ctl.appendChild(boxE);
K.seg(boxC, { label: 'اختر الدالة (\\(c = 1\\))', value: key, options: [['cont', 'متصلة'], ['hole', 'فجوة'], ['moved', 'نقطة مزاحة'], ['jump', 'قفزة'], ['inf', 'خط تقارب']] }, v => { key = v; upd(); });
K.slider(boxC, { label: 'المسافة \\(h\\) بين \\(x\\) و \\(c\\)', min: 0, max: 5, step: 1, value: hi, fmt: i => 'h = ' + HS[i] }, v => { hi = v; upd(); });
K.slider(boxE, { label: 'درجة كثيرة الحدود \\(n\\)', min: 1, max: 6, step: 1, value: deg }, v => { deg = v; upd(); });
K.seg(boxE, { label: 'إشارة المعامل الرئيس', value: '1', options: [['1', 'موجب \\(a_n > 0\\)'], ['-1', 'سالب \\(a_n < 0\\)']] }, v => { sgnA = +v; upd(); });
K.slider(boxE, { label: 'اتساع نافذة الرسم', min: 3, max: 40, step: 1, value: zoom }, v => { zoom = v; upd(); });
const g = x => sgnA * 0.5 * Math.pow(x, deg) + 1.5 * Math.pow(x, Math.max(deg - 1, 0)) - 2 * x + 1;
function gTex() { const a = (sgnA < 0 ? '-' : '') + '0.5x^{' + deg + '}'; const second = deg - 1 >= 2 ? ' + 1.5x^{' + (deg - 1) + '}' : deg - 1 === 1 ? ' + 1.5x' : ' + 1.5'; return 'f(x) = ' + a + second + ' - 2x + 1'; }
const show = (v) => (v === Infinity ? '\\infty' : v === -Infinity ? '-\\infty' : K.fmt(v, 4));
P.draw = p => {
  if (mode === 'c') {
    const F = FX[key], h = HS[hi];
    p.vline(1, 'mute', { dash: [5, 5], w: 1.4 });
    p.fn(F.f, 'c1', { w: 3, jump: F.jump });
    if (key === 'hole' || key === 'moved') p.pt(1, 2, 'c1', { hollow: true, r: 6 });
    if (key === 'moved') p.pt(1, 4, 'c1', { r: 6 });
    if (key === 'jump') { p.pt(1, 2, 'c1', { hollow: true, r: 6 }); p.pt(1, -1, 'c1', { r: 6 }); }
    const xl = 1 - h, xr = 1 + h; const yl = F.f(xl), yr = F.f(xr);
    p.pt(xl, Math.min(yl, 50), 'c2', { r: 6.5, ring: true, label: 'يسار', dx: -12, align: 'right' });
    p.pt(xr, Math.min(yr, 50), 'c3', { r: 6.5, ring: true, label: 'يمين' });
  } else {
    p.fn(g, 'c1', { w: 3 });
    p.fn(x => sgnA * 0.5 * Math.pow(x, deg), 'c4', { w: 2, dash: [6, 6] });
  }
};
function upd() {
  let h = '';
  if (mode === 'c') {
    const F = FX[key];
    P.set({ xmin: -3, xmax: 5, ymin: -3, ymax: 6, equal: false });
    K.legend(P, [['c1', 'f(x)'], ['c2', 'x \\to 1^-'], ['c3', 'x \\to 1^+']]);
    let rows = '';
    HS.forEach((s, i) => { if (i > hi && i !== hi) return; rows += '<tr><td>' + s + '</td><td>\\(' + show(F.f(1 - s)) + '\\)</td><td>\\(' + show(F.f(1 + s)) + '\\)</td></tr>'; });
    h += '<div>\\(' + F.tex + '\\)</div><div class="tbl-out"><table class="t"><thead><tr><th>\\(h\\)</th><th>\\(f(1 - h)\\) من اليسار</th><th>\\(f(1 + h)\\) من اليمين</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    if (hi >= 4) {
      h += '<div>\\(\\lim\\limits_{x \\to 1^-} f(x) = ' + show(F.L) + '\\)، \\(\\lim\\limits_{x \\to 1^+} f(x) = ' + show(F.R) + '\\)، \\(f(1) = ' + (F.fc == null ? '\\text{غير معرّفة}' : F.fc) + '\\)</div>';
      const v = { cont: '✓ النهايتان متساويتان وتساويان \\(f(1)\\): الدالة <b>متصلة</b> عند \\(x = 1\\).', hole: 'النهاية موجودة (\\(2\\)) لكن \\(f(1)\\) غير معرّفة: <b>عدم اتصال قابل للإزالة</b>.', moved: 'النهاية \\(2\\) لا تساوي \\(f(1) = 4\\): <b>عدم اتصال قابل للإزالة</b>؛ نُزيله بإعادة تعريف \\(f(1) = 2\\).', jump: 'النهايتان من الجهتين مختلفتان (\\(2 \\ne -1\\)): <b>عدم اتصال قفزي</b> غير قابل للإزالة.', inf: 'القيم تكبر بلا حدود من الجهتين: <b>عدم اتصال لانهائي</b>، والمستقيم \\(x = 1\\) خط تقارب رأسي.' }[key];
      h += '<div class="verdict">' + v + '</div>';
    } else h += '<div class="verdict">صغّر \\(h\\) أكثر (حتى \\(0.01\\) أو أقل) لتحكم على النهاية بثقة.</div>';
  } else {
    P.set({ xmin: -zoom, xmax: zoom, ymin: -zoom * 1.4, ymax: zoom * 1.4 });
    K.legend(P, [['c1', 'f(x)'], ['c4', (sgnA < 0 ? '-' : '') + '0.5x^{' + deg + '}']]);
    const R = sgnA > 0 ? '\\infty' : '-\\infty'; const Lft = (deg % 2 === 0) ? R : (sgnA > 0 ? '-\\infty' : '\\infty');
    h += '<div>\\(' + gTex() + '\\)</div><div class="big" style="font-size:18px;margin-top:6px">\\(\\lim\\limits_{x \\to -\\infty} f(x) = ' + Lft + '\\)<br>\\(\\lim\\limits_{x \\to \\infty} f(x) = ' + R + '\\)</div>';
    h += '<div class="verdict">الدرجة ' + (deg % 2 === 0 ? 'زوجية' : 'فردية') + ' والمعامل الرئيس ' + (sgnA > 0 ? 'موجب' : 'سالب') + '؛ ' + (deg % 2 === 0 ? 'الطرفان في الاتجاه نفسه.' : 'الطرفان في اتجاهين متعاكسين.') + ' وسّع النافذة لترى كيف يشبه المنحنى حدّه الرئيس.</div>';
  }
  out.innerHTML = h; K.math(out); P.render();
}
upd();
