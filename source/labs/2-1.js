const { ctl, out, fig } = K.layout(root);
let mode = 'f', a = 1, b = 2, h = 0, k = 0, A0 = 1000, r = 10, T = 5;
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -3, ymax: 10 });
K.seg(ctl, { label: 'الوضع', value: mode, options: [['f', '\\(y = a\\,b^{x-h} + k\\)'], ['p', 'نسبة مئوية عبر السنين']] }, v => { mode = v; g1.hidden = v !== 'f'; g2.hidden = v !== 'p'; upd(); });
const g1 = K.el('div', 'grp'); ctl.appendChild(g1); const g2 = K.el('div', 'grp'); g2.hidden = true; ctl.appendChild(g2);
K.slider(g1, { label: 'المعامل \\(a\\)', min: -3, max: 4, step: 0.5, value: a }, v => { a = v; upd(); });
K.slider(g1, { label: 'الأساس \\(b\\)', min: 0.1, max: 4, step: 0.05, value: b }, v => { b = v; upd(); });
K.slider(g1, { label: 'الانسحاب الأفقي \\(h\\)', min: -4, max: 4, step: 0.5, value: h }, v => { h = v; upd(); });
K.slider(g1, { label: 'الانسحاب الرأسي \\(k\\)', min: -3, max: 3, step: 0.5, value: k }, v => { k = v; upd(); });
K.slider(g2, { label: 'الكمية الابتدائية \\(a\\)', min: 100, max: 5000, step: 100, value: A0 }, v => { A0 = v; upd(); });
K.slider(g2, { label: 'نسبة التغير السنوية \\(r\\)', min: -50, max: 50, step: 1, value: r, fmt: v => (v > 0 ? '+' : '') + v + '%' }, v => { r = v; upd(); });
K.slider(g2, { label: 'عدد السنوات \\(t\\)', min: 0, max: 30, step: 1, value: T }, v => { T = v; upd(); });
const f = x => a * Math.pow(b, x - h) + k;
const n = v => K.fmt(v, 2);
P.draw = p => {
  if (mode === 'f') {
    p.hline(k, 'c2', { dash: [6, 5], w: 1.6 }); p.fn(f, 'c1', { w: 3 });
    p.pt(0, f(0), 'c2', { r: 6, label: '(0, ' + n(f(0)) + ')' });
    [-1, 0, 1, 2].forEach(i => { const x = h + i; p.pt(x, f(x), 'c1', { r: 4 }); });
  } else {
    const g = 1 + r / 100, F = t => A0 * Math.pow(g, t);
    p.fn(F, r >= 0 ? 'c1' : 'c2', { w: 3, from: 0 });
    p.fn(t => A0 * (1 + r / 100 * t), 'mute', { w: 1.8, dash: [6, 6], from: 0 });
    for (let t = 0; t <= T; t++) p.pt(t, F(t), r >= 0 ? 'c1' : 'c2', { r: t === T ? 7 : 3.5, ring: t === T });
    if (r > 0) { const d = Math.log(2) / Math.log(g); if (d <= 30) { p.hline(2 * A0, 'c5', { dash: [4, 5], w: 1.4 }); p.pt(d, 2 * A0, 'c5', { r: 5, label: 'الضعف', dy: -14 }); } }
  }
};
function upd() {
  let hh = '';
  if (mode === 'f') {
    P.set({ xmin: -6, xmax: 6, ymin: Math.min(-3, k - 3), ymax: Math.max(10, k + 6), equal: false });
    K.legend(P, [['c1', 'y = ' + n(a) + '\\cdot' + n(b) + '^{x' + (h ? (h > 0 ? '-' + n(h) : '+' + n(-h)) : '') + '}' + (k ? (k > 0 ? '+' + n(k) : n(k)) : '')], ['c2', 'y = ' + n(k)]]);
    let kind;
    if (Math.abs(b - 1) < 1e-9) kind = '\\(b = 1\\): الدالة ثابتة \\(y = ' + n(a + k) + '\\)، وليست أسية؛ لذا يُستثنى هذا الأساس.';
    else if (a === 0) kind = '\\(a = 0\\): الدالة ثابتة وليست أسية.';
    else { const grow = (b > 1) === (a > 0); kind = (b > 1 ? (a > 0 ? '<b>نمو أسي</b>: \\(b > 1\\) و \\(a > 0\\)؛ المنحنى متزايد.' : '\\(b > 1\\) مع \\(a < 0\\): انعكاس منحنى النمو حول خط التقارب؛ الدالة متناقصة.') : (a > 0 ? '<b>اضمحلال أسي</b>: \\(0 < b < 1\\) و \\(a > 0\\)؛ المنحنى متناقص يقترب من خط التقارب.' : '\\(0 < b < 1\\) مع \\(a < 0\\): الدالة متزايدة تقترب من خط التقارب من أسفله.')); void grow; }
    hh += '<h4>الخصائص</h4><div>المجال: \\(\\mathbb{R}\\)</div><div>المدى: \\(' + (a > 0 ? '(' + n(k) + ', \\infty)' : a < 0 ? '(-\\infty, ' + n(k) + ')' : '\\{' + n(k) + '\\}') + '\\)</div><div>خط التقارب: \\(y = ' + n(k) + '\\)</div><div>المقطع \\(y\\): \\(f(0) = ' + n(f(0)) + '\\)</div>';
    hh += '<div class="tbl-out"><table class="t"><tr><th>\\(x\\)</th>' + [-1, 0, 1, 2].map(i => '<td>' + n(h + i) + '</td>').join('') + '</tr><tr><th>\\(y\\)</th>' + [-1, 0, 1, 2].map(i => '<td>' + n(f(h + i)) + '</td>').join('') + '</tr></table></div>';
    hh += '<div class="verdict">' + kind + (Math.abs(b - 1) > 1e-9 && a !== 0 ? '<br>كل زيادة في \\(x\\) بمقدار 1 تضرب البعد عن خط التقارب في \\(' + n(b) + '\\).' : '') + '</div>';
  } else {
    const g = 1 + r / 100, F = A0 * Math.pow(g, T);
    const ymax = Math.max(A0 * 1.3, A0 * Math.pow(Math.max(g, 1), 30) * 1.05);
    P.set({ xmin: -2, xmax: 31, ymin: -ymax * 0.08, ymax: Math.min(ymax, A0 * 25), equal: false });
    K.legend(P, [[r >= 0 ? 'c1' : 'c2', 'y = ' + A0 + '(' + n(g) + ')^t'], ['mute', '\\text{linear}']]);
    hh += '<h4>' + (r > 0 ? 'نمو أسي، عامل النمو' : r < 0 ? 'اضمحلال أسي، عامل الاضمحلال' : 'لا تغيير، العامل') + ' \\(' + n(g) + '\\)</h4>';
    hh += '<div>\\(y = ' + A0 + '(' + n(g) + ')^{' + T + '}\\)</div><div class="big">\\(\\approx ' + K.fmt(F, 1) + '\\)</div>';
    hh += '<div>لو كان التغير <b>خطيًّا</b> (إضافة ' + Math.abs(r) + '% من الكمية الأصلية سنويًّا) لكانت الكمية \\(' + K.fmt(A0 * (1 + r / 100 * T), 1) + '\\).</div>';
    if (r > 0) hh += '<div class="verdict">تتضاعف الكمية بعد نحو \\(' + n(Math.log(2) / Math.log(g)) + '\\) سنة (حللناها بـ \\(' + n(g) + '^t = 2\\)؛ ستتعلم حلّها في الدرس \u200e2-6).</div>';
    else if (r < 0) hh += '<div class="verdict">تنقص الكمية إلى النصف بعد نحو \\(' + n(Math.log(0.5) / Math.log(g)) + '\\) سنة، لكنها لا تصل إلى الصفر أبدًا.</div>';
  }
  out.innerHTML = hh; K.math(out); P.render();
}
upd();
