const { ctl, out, fig } = K.layout(root);
const e = 1.6e-19;
let mode = 'cap', V = 400, dcm = 5, Cuf = 27, drop = 2, Vm = 300;
const W = [1.9e-14, 1.9e-14, 2.4e-14, 3.2e-14]; // أوزان القطرات
const NQ = [2, 2, 3, 4];
const dM = 0.016; // مسافة لوحي ميليكان (m)
const P = new K.Plot(fig, { xmin: 0, xmax: 10, ymin: 0, ymax: 8, bare: true, equal: true });
const gc = K.el('div', 'grp'), gm = K.el('div', 'grp');
K.seg(ctl, { label: 'النشاط', value: mode, options: [['cap', 'المكثف'], ['mil', 'ميليكان']] }, v => { mode = v; gc.hidden = v !== 'cap'; gm.hidden = v !== 'mil'; upd(); });
ctl.appendChild(gc); ctl.appendChild(gm); gm.hidden = true;
K.slider(gc, { label: 'فرق الجهد \\(\\Delta V\\)', min: 50, max: 800, step: 50, value: V, fmt: v => v + ' V' }, v => { V = v; upd(); });
K.slider(gc, { label: 'المسافة بين اللوحين \\(d\\)', min: 1, max: 10, step: 0.5, value: dcm, fmt: v => v + ' cm' }, v => { dcm = v; upd(); });
K.slider(gc, { label: 'السعة \\(C\\)', min: 1, max: 50, step: 1, value: Cuf, fmt: v => v + ' μF' }, v => { Cuf = v; upd(); });
K.seg(gm, { label: 'القطرة', value: String(drop), options: [['1', 'أ'], ['2', 'ب'], ['3', 'ج']] }, v => { drop = +v; upd(); });
K.slider(gm, { label: 'فرق الجهد بين اللوحين', min: 0, max: 1500, step: 5, value: Vm, fmt: v => v + ' V' }, v => { Vm = v; upd(); });
P.draw = p => {
  if (mode === 'cap') {
    const gap = 0.6 + dcm * 0.55, top = 4 + gap / 2, bot = 4 - gap / 2;
    p.seg(1, top, 9, top, 'c2', { w: 6 }); p.seg(1, bot, 9, bot, 'c3', { w: 6 });
    for (let x = 1.5; x <= 8.5; x += 1) p.seg(x, top - 0.15, x, bot + 0.35, 'c1', { w: 1.4, arrow: true });
    for (let x = 1.4; x <= 8.6; x += 0.9) { p.text(x, top + 0.4, '+', 'c2', { align: 'center', bold: true }); p.text(x, bot - 0.4, '−', 'c3', { align: 'center', bold: true }); }
  } else {
    p.seg(1, 6.5, 9, 6.5, 'c2', { w: 6 }); p.seg(1, 1.5, 9, 1.5, 'c3', { w: 6 });
    const q = NQ[drop] * e, E = Vm / dM, Fe = q * E, w = W[drop], net = Fe - w;
    const y = 4 + Math.max(-2, Math.min(2, net / w * 1.5));
    p.pt(5, y, 'c5', { r: 9 });
    p.seg(5.4, y, 5.4, y + 1.2 * Fe / w, 'c2', { w: 3, arrow: Fe > 0 }); p.seg(4.6, y, 4.6, y - 1.2, 'c4', { w: 3, arrow: true });
    p.text(6.2, y + 0.6, 'qE', 'c2', { bold: true }); p.text(3.6, y - 0.6, 'mg', 'c4', { bold: true });
    if (Math.abs(net) / w < 0.03) p.text(5, 7.4, 'القطرة معلّقة!', 'ok', { align: 'center', bold: true, size: 15 });
  }
};
function upd() {
  let s;
  if (mode === 'cap') {
    const E = V / (dcm / 100), q = Cuf * 1e-6 * V;
    s = '<div>\\(E = \\dfrac{\\Delta V}{d} = \\dfrac{' + V + '}{' + (dcm / 100).toFixed(3) + '}\\)</div><div class="big">\\(E \\approx ' + K.fmt(E, 4) + '\\ \\text{N/C}\\)</div><div>\\(q = C\\Delta V = ' + K.fmt(q * 1000, 4) + ' \\times 10^{-3}\\ \\text{C}\\)</div>';
    s += '<div class="verdict">المجال بين اللوحين منتظم: أسهمه متوازية ومتساوية. تقريب اللوحين مع ثبات فرق الجهد يقوّي المجال، وزيادة فرق الجهد تزيد الشحنة المخزنة.</div>';
  } else {
    const q = NQ[drop] * e, E = Vm / dM, Fe = q * E, w = W[drop], net = Fe - w;
    const Vb = w * dM / q;
    s = '<div>وزن القطرة \\(' + K.fmt(w * 1e14, 3) + ' \\times 10^{-14}\\ \\text{N}\\)، والمسافة بين اللوحين \\(1.6\\ \\text{cm}\\)</div><div>\\(E = ' + K.fmt(E, 4) + '\\ \\text{N/C}\\)</div>';
    if (Math.abs(net) / w < 0.03) s += '<div class="big">\\(q = \\dfrac{mg}{E} \\approx ' + K.fmt(w / E * 1e19, 3) + ' \\times 10^{-19}\\ \\text{C} = ' + NQ[drop] + 'e\\)</div><div class="verdict">تعلّقت القطرة: القوة الكهربائية تساوي الوزن. شحنتها مضاعف صحيح للشحنة الأساسية.</div>';
    else s += '<div class="big">' + (net > 0 ? 'القطرة تصعد' : 'القطرة تهبط') + '</div><div class="verdict">' + (net > 0 ? 'القوة الكهربائية أكبر من الوزن: خفّض فرق الجهد.' : 'الوزن أكبر من القوة الكهربائية: ارفع فرق الجهد.') + ' (تلميح: القيمة المطلوبة قرب \\(' + Math.round(Vb / 5) * 5 + '\\ \\text{V}\\))</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
