const { ctl, out, fig } = K.layout(root);
let method = 'rnd', n = 40, p = 45, pop = [], sample = [], ests = [], seed = 11;
const P = new K.Plot(fig, { xmin: -1, xmax: 26, ymin: -9, ymax: 21, equal: false, bare: true });
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
function build() { seed = 11 + p; pop = []; // الصفوف الأولى (قرب المقصف) أميل لتفضيل «أ»
  for (let i = 0; i < 500; i++) { const row = Math.floor(i / 25); const bias = (10 - row) * 0.025; pop.push(rnd() < Math.min(0.97, Math.max(0.03, p / 100 + bias))); }
  sample = []; ests = []; }
K.seg(ctl, { label: 'طريقة المعاينة', value: method, options: [['rnd', 'عشوائية'], ['conv', 'ملاءمة (الأقرب)'], ['vol', 'استجابة تطوعية']] }, v => { method = v; sample = []; ests = []; upd(); });
K.slider(ctl, { label: 'حجم العينة \\(n\\)', min: 10, max: 200, step: 10, value: n }, v => { n = v; upd(); });
K.slider(ctl, { label: 'النسبة الحقيقية تقريبًا', min: 20, max: 80, step: 5, value: p, fmt: v => v + '%' }, v => { p = v; build(); upd(); });
const row = K.el('div', 'btns'); const b1 = K.el('button', 'btn p', 'اسحب عينة'); const b2 = K.el('button', 'btn', 'اسحب 10 عينات'); const b3 = K.el('button', 'btn', 'مسح'); [b1, b2, b3].forEach(b => { b.type = 'button'; row.appendChild(b); }); ctl.appendChild(row);
const truth = () => pop.filter(Boolean).length / 5;
function draw1() {
  let idx = [];
  if (method === 'rnd') { const a = pop.map((_, i) => i); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } idx = a.slice(0, n); }
  else if (method === 'conv') idx = pop.map((_, i) => i).slice(0, n);
  else { const cand = pop.map((_, i) => i).filter(i => rnd() < (pop[i] ? 0.6 : 0.2)); idx = cand.slice(0, n); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; } }
  sample = idx; ests.push(idx.filter(i => pop[i]).length / idx.length * 100); if (ests.length > 40) ests.shift();
}
b1.addEventListener('click', () => { draw1(); upd(); }); b2.addEventListener('click', () => { for (let k = 0; k < 10; k++) draw1(); upd(); }); b3.addEventListener('click', () => { sample = []; ests = []; upd(); });
P.draw = pl => {
  const S = new Set(sample);
  pop.forEach((a, i) => { const x = i % 25, y = 19.5 - Math.floor(i / 25); pl.pt(x + 0.5, y, a ? 'c2' : 'c3', { r: S.has(i) ? 4.6 : 2.6, ring: false }); if (S.has(i)) pl.pt(x + 0.5, y, 'ink', { r: 6.5, hollow: true }); });
  pl.text(12.5, 21, 'المقصف (الصفوف الأمامية)', 'mute', { align: 'center', size: 12 });
  // شريط التقديرات من 0% إلى 100%
  const X = v => 0.5 + v / 100 * 24.5, Y = -4.5;
  pl.seg(X(0), Y, X(100), Y, 'axis', { w: 1.4 }); [0, 25, 50, 75, 100].forEach(v => { pl.seg(X(v), Y - 0.4, X(v), Y + 0.4, 'axis', { w: 1 }); pl.text(X(v), Y - 1.6, v + '%', 'mute', { align: 'center', size: 11 }); });
  pl.seg(X(truth()), Y - 2.6, X(truth()), Y + 2.8, 'ok', { w: 2.4 }); pl.text(X(truth()), Y + 3.6, 'الحقيقة', 'ok', { align: 'center', size: 12, bold: true });
  ests.forEach((e, k) => pl.pt(X(e), Y + 0.9 + (k % 4) * 0.55, k === ests.length - 1 ? 'c2' : 'c4', { r: k === ests.length - 1 ? 5.5 : 3.5 }));
};
function upd() {
  K.legend(P, [['c2', '\\text{A}'], ['c3', '\\text{other}']]);
  const t = truth(); let h = '<h4>النسبة الحقيقية في المجتمع: \\(' + K.fmt(t, 1) + '\\%\\)</h4>';
  if (ests.length) { const last = ests[ests.length - 1], mean = ests.reduce((a, b) => a + b, 0) / ests.length;
    h += '<div>تقدير آخر عينة: \\(' + K.fmt(last, 1) + '\\%\\) — متوسط ' + ests.length + ' عينة: \\(' + K.fmt(mean, 1) + '\\%\\)</div>';
    const off = mean - t;
    h += '<div class="verdict">' + (method === 'rnd' ? 'التقديرات العشوائية تتوزع حول الحقيقة (لا تحيز)، وتقترب منها أكثر كلما كبر حجم العينة.' : (Math.abs(off) > 4 ? 'التقديرات منحازة باستمرار إلى ' + (off > 0 ? 'الأعلى' : 'الأسفل') + ' بنحو ' + K.fmt(Math.abs(off), 1) + ' نقطة مئوية؛ تكبير العينة لا يعالج التحيز.' : 'لاحظ اتجاه التقديرات؛ جرّب حجومًا مختلفة.')) + '</div>';
  } else h += '<div class="verdict">اضغط «اسحب عينة». النقاط المحاطة بدائرة هي العينة، والنقاط أسفل الرسم تقديرات العينات المتتالية.</div>';
  out.innerHTML = h; K.math(out); P.render();
}
build(); upd();
