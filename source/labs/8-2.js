const { ctl, out, fig } = K.layout(root);
const LIM = [
  { tex: '\\lim\\limits_{x \\to 2} (x^3 - 3x + 5)', c: 2, f: x => x ** 3 - 3 * x + 5, g: null, L: 7, view: [-2.5, 3.5, -2, 14],
    s: ['كثيرة حدود: نعوّض مباشرة.', '2^3 - 3(2) + 5 = 8 - 6 + 5 = 7'] },
  { tex: '\\lim\\limits_{x \\to 3} \\dfrac{x^2 - 9}{x - 3}', c: 3, f: x => (x * x - 9) / (x - 3), g: x => x + 3, L: 6, view: [-1, 6, -1, 10],
    s: ['التعويض المباشر: \\(\\frac{9 - 9}{3 - 3} = \\frac00\\) صيغة غير محددة.', '\\dfrac{(x - 3)(x + 3)}{x - 3} = x + 3,\\quad x \\ne 3', '\\lim\\limits_{x \\to 3}(x + 3) = 6'] },
  { tex: '\\lim\\limits_{x \\to -2} \\dfrac{x^2 + 5x + 6}{x + 2}', c: -2, f: x => (x * x + 5 * x + 6) / (x + 2), g: x => x + 3, L: 1, view: [-5, 2, -2, 5],
    s: ['التعويض المباشر: \\(\\frac{4 - 10 + 6}{0} = \\frac00\\) صيغة غير محددة.', '\\dfrac{(x + 2)(x + 3)}{x + 2} = x + 3,\\quad x \\ne -2', '\\lim\\limits_{x \\to -2}(x + 3) = 1'] },
  { tex: '\\lim\\limits_{x \\to 1} \\dfrac{x^3 - 1}{x - 1}', c: 1, f: x => (x ** 3 - 1) / (x - 1), g: x => x * x + x + 1, L: 3, view: [-2, 2.5, -1, 7],
    s: ['التعويض المباشر يعطي \\(\\frac00\\).', 'x^3 - 1 = (x - 1)(x^2 + x + 1)', '\\lim\\limits_{x \\to 1}(x^2 + x + 1) = 1 + 1 + 1 = 3'] },
  { tex: '\\lim\\limits_{x \\to 0} \\dfrac{\\sqrt{x + 1} - 1}{x}', c: 0, f: x => (Math.sqrt(x + 1) - 1) / x, g: x => 1 / (Math.sqrt(x + 1) + 1), L: 0.5, view: [-1.2, 3, -0.2, 1.2],
    s: ['التعويض المباشر يعطي \\(\\frac00\\)، وفي البسط جذر: نضرب في المرافق.', '\\dfrac{\\sqrt{x + 1} - 1}{x} \\cdot \\dfrac{\\sqrt{x + 1} + 1}{\\sqrt{x + 1} + 1} = \\dfrac{x}{x(\\sqrt{x + 1} + 1)} = \\dfrac{1}{\\sqrt{x + 1} + 1}', '\\lim\\limits_{x \\to 0} \\dfrac{1}{\\sqrt{x + 1} + 1} = \\dfrac{1}{2}'] }
];
let mode = 'c', li = 1, shown = 1, m = 2, n = 2, a = 3, b = 2;
const P = new K.Plot(fig, { xmin: -1, xmax: 6, ymin: -1, ymax: 10 });
const gc = K.el('div', 'grp'), gi = K.el('div', 'grp');
K.seg(ctl, { label: 'النوع', value: mode, options: [['c', 'عند عدد \\(c\\)'], ['inf', 'عند المالانهاية']] }, v => { mode = v; gc.hidden = v !== 'c'; gi.hidden = v !== 'inf'; upd(); });
ctl.appendChild(gc); ctl.appendChild(gi); gi.hidden = true;
K.select(gc, { label: 'اختر النهاية', value: String(li), options: [['0', 'كثيرة حدود (تعويض مباشر)'], ['1', 'فرق مربعين ÷ (x − 3)'], ['2', 'ثلاثية حدود ÷ (x + 2)'], ['3', 'فرق مكعبين ÷ (x − 1)'], ['4', 'جذر ÷ x (المرافق)']] }, v => { li = +v; shown = 1; upd(); });
const row = K.el('div', 'btns'); const bn = K.el('button', 'btn p', 'الخطوة التالية'); const br = K.el('button', 'btn', 'من البداية');
[bn, br].forEach(x => { x.type = 'button'; row.appendChild(x); }); gc.appendChild(row);
bn.addEventListener('click', () => { shown = Math.min(shown + 1, LIM[li].s.length); upd(); });
br.addEventListener('click', () => { shown = 1; upd(); });
K.slider(gi, { label: 'درجة البسط \\(m\\)', min: 0, max: 3, step: 1, value: m }, v => { m = v; upd(); });
K.slider(gi, { label: 'درجة المقام \\(n\\)', min: 1, max: 3, step: 1, value: n }, v => { n = v; upd(); });
K.slider(gi, { label: 'المعامل الرئيس للبسط \\(a\\)', min: 1, max: 6, step: 1, value: a }, v => { a = v; upd(); });
K.slider(gi, { label: 'المعامل الرئيس للمقام \\(b\\)', min: 1, max: 4, step: 1, value: b }, v => { b = v; upd(); });
const rf = x => (a * x ** m + 1) / (b * x ** n + 2);
P.draw = p => {
  if (mode === 'c') {
    const Lm = LIM[li]; p.vline(Lm.c, 'mute', { dash: [4, 5], w: 1.2 });
    p.fn(Lm.f, 'c1', { w: 3 });
    if (Lm.g) { p.pt(Lm.c, Lm.L, 'c1', { r: 6, hollow: true }); if (shown >= Lm.s.length) p.pt(Lm.c, Lm.L, 'c2', { r: 4 }); }
    else if (shown >= 2) p.pt(Lm.c, Lm.L, 'c2', { r: 6, ring: true });
    if (shown >= Lm.s.length) p.hline(Lm.L, 'c2', { dash: [6, 5], w: 1.4 });
  } else {
    const H = m < n ? 0 : m === n ? a / b : null; if (H !== null) p.hline(H, 'c4', { dash: [6, 5], w: 1.8 });
    p.fn(rf, 'c1', { w: 3 });
  }
};
const T = s => /[\u0600-\u06FF]/.test(s) ? '<div>' + s + '</div>' : '<div>\\(' + s + '\\)</div>';
function upd() {
  if (mode === 'c') {
    const Lm = LIM[li]; P.set({ xmin: Lm.view[0], xmax: Lm.view[1], ymin: Lm.view[2], ymax: Lm.view[3] });
    K.legend(P, [['c1', 'f(x)'], ['c2', 'L = ' + K.fmt(Lm.L, 3)]]);
    let h = '<h4>\\(' + Lm.tex + '\\)</h4><ol class="lab-steps">' + Lm.s.slice(0, shown).map(x => '<li>' + T(x) + '</li>').join('') + '</ol>';
    if (shown >= Lm.s.length) h += '<div class="big">\\(= ' + K.fmt(Lm.L, 3) + '\\)</div><div class="verdict">' + (Lm.g ? 'الدالة غير معرّفة عند \\(x = ' + Lm.c + '\\) (ثقب في التمثيل)، لكن القيم حولها تقترب من \\(' + K.fmt(Lm.L, 3) + '\\). التبسيط أزال العامل المسبب للصفر في المقام.' : 'التعويض المباشر كفى لأن الدالة كثيرة حدود متصلة.') + '</div>';
    else h += '<div class="verdict">اضغط «الخطوة التالية».</div>';
    bn.disabled = shown >= Lm.s.length;
    out.innerHTML = h;
  } else {
    P.set({ xmin: -12, xmax: 12, ymin: -6, ymax: 6 });
    const num = (m === 0 ? String(a) : (a === 1 ? '' : a) + (m === 1 ? 'x' : 'x^' + m)) + ' + 1';
    const den = (b === 1 ? '' : b) + (n === 1 ? 'x' : 'x^' + n) + ' + 2';
    const H = m < n ? 0 : m === n ? a / b : null;
    K.legend(P, [['c1', 'f(x)']].concat(H !== null ? [['c4', 'y = ' + K.fmt(H, 3)]] : []));
    let h = '<h4>\\(f(x) = \\dfrac{' + num + '}{' + den + '}\\)</h4>';
    h += '<div class="tbl-out"><table class="t"><thead><tr><th>\\(x\\)</th><th>\\(f(x)\\)</th></tr></thead><tbody>' + [10, 100, 1000, 10000].map(x => '<tr><td>\\(' + x + '\\)</td><td>\\(' + K.fmt(rf(x), 5) + '\\)</td></tr>').join('') + '</tbody></table></div>';
    h += '<div class="verdict">' + (m < n ? 'درجة البسط أصغر من درجة المقام: \\(\\lim\\limits_{x \\to \\infty} f(x) = 0\\).' : m === n ? 'الدرجتان متساويتان: النهاية نسبة المعاملين الرئيسين \\(\\frac{' + a + '}{' + b + '} = ' + K.fmt(a / b, 3) + '\\).' : 'درجة البسط أكبر: القيم تكبر بلا حدود (\\(' + (a > 0 ? '' : '-') + '\\infty\\))، فلا توجد نهاية عددية.') + '</div>';
    out.innerHTML = h;
  }
  K.math(out); P.render();
}
upd();
