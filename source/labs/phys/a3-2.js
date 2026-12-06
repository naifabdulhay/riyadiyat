const { ctl, out, fig } = K.layout(root);
const V = 343;
let mode = 'pipe', type = 'closed', Lm = 0.5, n = 1, fa = 440, fb = 444;
const P = new K.Plot(fig, { xmin: -0.05, xmax: 1.05, ymin: -1.6, ymax: 1.6, bare: true });
const gp = K.el('div', 'grp'), gb = K.el('div', 'grp');
K.seg(ctl, { label: 'النشاط', value: mode, options: [['pipe', 'الأنبوب'], ['beat', 'الإيقاع']] }, v => { mode = v; gp.hidden = v !== 'pipe'; gb.hidden = v !== 'beat'; upd(); });
ctl.appendChild(gp); ctl.appendChild(gb); gb.hidden = true;
const sn = { };
K.seg(gp, { label: 'نوع الأنبوب', value: type, options: [['closed', 'مغلق الطرف'], ['open', 'مفتوح الطرفين']] }, v => { type = v; if (type === 'closed' && n % 2 === 0) n = n - 1; sn.s.v = n; upd(); });
K.slider(gp, { label: 'طول الأنبوب \\(L\\)', min: 0.2, max: 1.5, step: 0.05, value: Lm, fmt: v => v.toFixed(2) + ' m' }, v => { Lm = v; upd(); });
sn.s = K.slider(gp, { label: 'رقم التوافقية \\(n\\)', min: 1, max: 6, step: 1, value: n }, v => { n = (type === 'closed' && v % 2 === 0) ? v - 1 : v; sn.s.v = n; upd(); });
K.slider(gb, { label: 'التردد الأول', min: 430, max: 450, step: 1, value: fa, fmt: v => v + ' Hz' }, v => { fa = v; upd(); });
K.slider(gb, { label: 'التردد الثاني', min: 430, max: 450, step: 1, value: fb, fmt: v => v + ' Hz' }, v => { fb = v; upd(); });
P.draw = p => {
  if (mode === 'pipe') {
    const lam = type === 'closed' ? 4 * Lm / n : 2 * Lm / n;
    p.poly([[0, 1.25], [1, 1.25]], 'ink', { w: 3 }); p.poly([[0, -1.25], [1, -1.25]], 'ink', { w: 3 });
    if (type === 'closed') p.seg(0, -1.25, 0, 1.25, 'ink', { w: 6 });
    // سعة الإزاحة: عقدة عند الطرف المغلق (x = 0)، وبطن عند المفتوح
    const amp = s => type === 'closed' ? Math.sin(2 * Math.PI * s * Lm / lam) : Math.cos(2 * Math.PI * s * Lm / lam);
    p.fn(s => amp(s), 'c1', { w: 3, from: 0, to: 1 }); p.fn(s => -amp(s), 'c1', { w: 3, from: 0, to: 1 });
    for (let i = 0; i <= 200; i++) { const s = i / 200; if (Math.abs(amp(s)) < 0.02) p.pt(s, 0, 'c2', { r: 5 }); }
    p.text(0.5, 1.48, 'نمط سعة اهتزاز جزيئات الهواء (العقد بالأحمر)', 'ink', { align: 'center', size: 12 });
  } else {
    const fbt = Math.abs(fa - fb);
    // الموجة الحاملة مرسومة بتردد مصغّر للتوضيح، والغلاف بتردد الإيقاع الحقيقي
    p.fn(x => Math.cos(Math.PI * fbt * x) * Math.sin(2 * Math.PI * 40 * x) * 2 / 2.2, 'c1', { w: 1.2 });
    p.fn(x => Math.abs(Math.cos(Math.PI * fbt * x)) * 2 / 2.2, 'c2', { w: 2.4 });
    p.fn(x => -Math.abs(Math.cos(Math.PI * fbt * x)) * 2 / 2.2, 'c2', { w: 2.4 });
  }
};
function upd() {
  let s;
  if (mode === 'pipe') {
    P.set({ xmin: -0.05, xmax: 1.05, ymin: -1.7, ymax: 1.7, bare: true });
    const lam = type === 'closed' ? 4 * Lm / n : 2 * Lm / n, f = V / lam;
    s = '<div>\\(\\lambda = \\dfrac{' + (type === 'closed' ? '4L' : '2L') + '}{n} = ' + K.fmt(lam, 3) + '\\ \\text{m}\\)</div><div>\\(f_' + n + ' = \\dfrac{v}{\\lambda}\\)</div><div class="big">\\(f_' + n + ' \\approx ' + K.fmt(f, 4) + '\\ \\text{Hz}\\)</div>';
    s += '<div class="verdict">' + (type === 'closed' ? 'الطرف المغلق عقدة والمفتوح بطن، فلا يتسع الأنبوب إلا لعدد فردي من أرباع الطول الموجي: التوافقيات 1، 3، 5 فقط.' : 'الطرفان بطنان، فيتسع الأنبوب لعدد صحيح من أنصاف الطول الموجي: كل التوافقيات.') + ' الأنبوب الأطول تردده أقل.</div>';
  } else {
    P.set({ xmin: 0, xmax: 1, ymin: -1.3, ymax: 1.3, bare: false, xlab: 't (s)', ylab: '' });
    const fbt = Math.abs(fa - fb);
    s = '<div>\\(f_{beat} = |' + fa + ' - ' + fb + '|\\)</div><div class="big">\\(' + fbt + '\\) ضربة/ثانية</div>';
    s += '<div class="verdict">' + (fbt === 0 ? 'الترددان متساويان: لا ضربات، وهذا ما يبحث عنه العازف عند ضبط آلته.' : 'الغلاف الأحمر يبيّن علو الصوت: يرتفع وينخفض ' + fbt + ' مرات في الثانية (الموجة الخضراء مرسومة بتردد مصغّر للتوضيح). قرّب الترددين لتبطؤ الضربات.') + '</div>';
  }
  out.innerHTML = s; K.math(out); P.render();
}
upd();
