const { ctl, out, fig } = K.layout(root);
let mode = 'e', b = 2, p = 1, q = 0, m = 3, rel = '=', Pm = 10000, rr = 4, nn = 12, tt = 5;
const P = new K.Plot(fig, { xmin: -6, xmax: 6, ymin: -2, ymax: 12 });
K.seg(ctl, { label: 'الوضع', value: mode, options: [['e', 'معادلة/متباينة أسية'], ['c', 'الربح المركب']] }, v => { mode = v; g1.hidden = v !== 'e'; g2.hidden = v !== 'c'; upd(); });
const g1 = K.el('div', 'grp'); ctl.appendChild(g1); const g2 = K.el('div', 'grp'); g2.hidden = true; ctl.appendChild(g2);
K.seg(g1, { label: 'الأساس \\(b\\)', value: '2', options: [['2', '2'], ['3', '3'], ['4', '4'], ['5', '5'], ['0.5', '\\(\\tfrac{1}{2}\\)']] }, v => { b = +v; upd(); });
K.slider(g1, { label: 'معامل \\(x\\) في الأس \\(p\\)', min: -3, max: 3, step: 0.5, value: p, fmt: v => v === 0 ? '0 (غير مسموح)' : K.fmt(v, 1) }, v => { p = v; upd(); });
K.slider(g1, { label: 'الحد الثابت في الأس \\(q\\)', min: -4, max: 4, step: 1, value: q }, v => { q = v; upd(); });
K.slider(g1, { label: 'الطرف الأيمن \\(c = b^m\\)، اختر \\(m\\)', min: -3, max: 5, step: 1, value: m }, v => { m = v; upd(); });
K.seg(g1, { label: 'نوع العلاقة', value: '=', options: [['=', '='], ['>', '>'], ['<', '<']] }, v => { rel = v; upd(); });
K.slider(g2, { label: 'المبلغ المستثمر \\(P\\)', min: 1000, max: 50000, step: 1000, value: Pm }, v => { Pm = v; upd(); });
K.slider(g2, { label: 'نسبة الربح السنوية \\(r\\)', min: 1, max: 12, step: 0.5, value: rr, fmt: v => v + '%' }, v => { rr = v; upd(); });
K.seg(g2, { label: 'عدد مرات إضافة الربح سنويًّا \\(n\\)', value: '12', options: [['1', 'سنوي 1'], ['2', 'نصف سنوي 2'], ['4', 'ربعي 4'], ['12', 'شهري 12'], ['365', 'يومي 365']] }, v => { nn = +v; upd(); });
K.slider(g2, { label: 'عدد السنوات \\(t\\)', min: 1, max: 30, step: 1, value: tt }, v => { tt = v; upd(); });
const n = v => K.fmt(v, 3);
const L = x => Math.pow(b, p * x + q), C = () => Math.pow(b, m);
const bTex = () => b === 0.5 ? '\\left(\\tfrac{1}{2}\\right)' : String(b);
function sol() { return p === 0 ? null : (m - q) / p; }
function flips() { return (b < 1) !== (p < 0); }
P.draw = pl => {
  if (mode === 'e') {
    const xs = sol(), c = C();
    if (xs != null && rel !== '=') { const right = (rel === '>') !== flips(); pl.band(right ? xs : pl.v.xmin, right ? pl.v.xmax : xs, 'c1', 0.12); }
    pl.hline(c, 'c2', { w: 2.4 }); pl.fn(L, 'c1', { w: 3 });
    if (xs != null) { pl.vline(xs, 'mute', { dash: [4, 5], w: 1.2 }); pl.pt(xs, c, 'c2', { r: 7, ring: true, label: '(' + n(xs) + ', ' + n(c) + ')' }); pl.pt(xs, 0, rel === '=' ? 'c2' : 'c1', { r: 6, hollow: rel !== '=' }); }
  } else {
    const A = t => Pm * Math.pow(1 + rr / 100 / nn, nn * t);
    pl.fn(t => Pm * (1 + rr / 100 * t), 'mute', { dash: [6, 6], w: 1.8, from: 0 });
    pl.fn(A, 'c1', { w: 3, from: 0 });
    pl.pt(tt, A(tt), 'c2', { r: 7, ring: true });
  }
};
function upd() {
  let h = '';
  if (mode === 'e') {
    const c = C(), xs = sol();
    const lo = Math.min(-1, c * -0.1), hi = Math.max(c * 1.6, 4);
    P.set({ xmin: -6, xmax: 6, ymin: lo, ymax: Math.min(hi, 200) });
    const lhs = bTex() + '^{' + (p === 1 ? '' : p === -1 ? '-' : n(p)) + 'x' + (q ? (q > 0 ? '+' + q : q) : '') + '}';
    K.legend(P, [['c1', 'y = ' + lhs], ['c2', 'y = ' + n(c)]]);
    const relT = rel === '=' ? '=' : rel === '>' ? '>' : '<';
    h += '<h4>\\(' + lhs + ' ' + relT + ' ' + n(c) + '\\)</h4>';
    if (xs == null) h += '<div class="verdict">إذا كان \\(p = 0\\) يختفي المتغير من الأس؛ اختر \\(p \\ne 0\\).</div>';
    else {
      const steps = ['نكتب الطرف الأيمن بالأساس نفسه: \\(' + n(c) + ' = ' + bTex() + '^{' + m + '}\\)'];
      if (rel === '=') steps.push('خاصية المساواة: \\(' + (p === 1 ? '' : n(p)) + 'x' + (q ? (q > 0 ? '+' + q : q) : '') + ' = ' + m + '\\)');
      else {
        const r2 = b < 1 ? (rel === '>' ? '<' : '>') : rel;
        steps.push((b < 1 ? 'الأساس بين 0 و 1 فالدالة متناقصة؛ <b>ينعكس</b> اتجاه المتباينة: ' : 'الأساس أكبر من 1؛ يبقى الاتجاه: ') + '\\(' + (p === 1 ? '' : n(p)) + 'x' + (q ? (q > 0 ? '+' + q : q) : '') + ' ' + r2 + ' ' + m + '\\)');
        if (p < 0) steps.push('نقسم على \\(' + n(p) + '\\) السالب؛ فينعكس الاتجاه مرة أخرى.');
      }
      const finalRel = rel === '=' ? '=' : ((rel === '>') !== flips() ? '>' : '<');
      h += '<ol style="margin:0;padding-inline-start:1.2em">' + steps.map(s => '<li>' + s + '</li>').join('') + '</ol>';
      h += '<div class="big" style="margin-top:6px">\\(x ' + finalRel + ' ' + n(xs) + '\\)</div>';
      h += '<div class="verdict">' + (rel === '=' ? 'الحل هو الإحداثي \\(x\\) لنقطة تقاطع المنحنى مع المستقيم الأفقي.' : 'المنطقة المظلّلة هي قيم \\(x\\) التي يكون فيها المنحنى ' + (rel === '>' ? 'أعلى' : 'أسفل') + ' المستقيم.') + '</div>';
    }
  } else {
    const A = Pm * Math.pow(1 + rr / 100 / nn, nn * tt);
    P.set({ xmin: -1, xmax: Math.max(tt * 1.3, 5), ymin: -Pm * 0.1, ymax: A * 1.25 });
    K.legend(P, [['c1', 'A(t)'], ['mute', '\\text{simple}']]);
    h += '<div>\\(A = ' + Pm + '\\left(1 + \\dfrac{' + (rr / 100) + '}{' + nn + '}\\right)^{' + nn + '\\times' + tt + '}\\)</div><div class="big">\\(\\approx ' + K.fmt(A, 2) + '\\) ريال</div>';
    h += '<div>الربح: \\(' + K.fmt(A - Pm, 2) + '\\) ريال. أما الربح البسيط (على المبلغ الأصلي فقط) فيعطي \\(' + K.fmt(Pm * (1 + rr / 100 * tt), 2) + '\\).</div>';
    const rows = [1, 2, 4, 12, 365].map(k => '<tr' + (k === nn ? ' style="font-weight:700"' : '') + '><td>' + k + '</td><td>' + K.fmt(Pm * Math.pow(1 + rr / 100 / k, k * tt), 2) + '</td></tr>').join('');
    h += '<div class="tbl-out"><table class="t"><thead><tr><th>\\(n\\)</th><th>الرصيد بعد ' + tt + ' سنة</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
  }
  out.innerHTML = h; K.math(out); P.render();
}
upd();
